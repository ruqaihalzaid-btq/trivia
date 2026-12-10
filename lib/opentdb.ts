// Open Trivia Database client: https://opentdb.com (questions licensed CC BY-SA 4.0).
// Runs in the browser. The API rate-limits each IP hard (about one call per 5 seconds, longer after a burst),
// so this fetches a batch into a pool and serves rounds from it, calling the API as rarely as possible.

export type ApiQuestion = { category: string; text: string; answer: string; choices: string[] };

/** Open Trivia DB's id for "Entertainment: Cartoon & Animations". */
export const CARTOON_CATEGORY_ID = 32;

const API = "https://opentdb.com/api.php";
const BATCH = 20;
const RETRY_WAITS = [6000, 12000]; // after a 429
const SEEN_KEY = "otdb-seen";

type Raw = { category: string; question: string; correct_answer: string; incorrect_answers: string[] };

const decode = (s: string) => decodeURIComponent(s);
const wait = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });

// Questions already played this session, so refills don't serve them again.
function seen(): Set<string> {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(SEEN_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
}

function markSeen(texts: string[]) {
  const all = seen();
  texts.forEach((t) => all.add(t));
  try {
    sessionStorage.setItem(SEEN_KEY, JSON.stringify([...all]));
  } catch {}
}

function forget() {
  try {
    sessionStorage.removeItem(SEEN_KEY);
  } catch {}
}

const pools = new Map<number, ApiQuestion[]>();
const inflight = new Map<number, Promise<void>>();

/** One API call (with retries on the rate limit) that adds a batch to the category's pool. */
function refill(category: number): Promise<void> {
  const running = inflight.get(category);
  if (running) return running;

  const job = (async () => {
    for (let attempt = 0; ; attempt++) {
      const res = await fetch(`${API}?amount=${BATCH}&category=${category}&type=multiple&encode=url3986`, { cache: "no-store" });
      if (res.status === 429 && attempt < RETRY_WAITS.length) {
        await wait(RETRY_WAITS[attempt]);
        continue;
      }
      if (!res.ok) throw new Error(`Open Trivia DB answered HTTP ${res.status}`);
      const body: { response_code: number; results?: Raw[] } = await res.json();
      if (body.response_code !== 0 || !body.results?.length) throw new Error(`Open Trivia DB code ${body.response_code}`);

      const done = seen();
      const pool = pools.get(category) ?? [];
      const have = new Set(pool.map((q) => q.text));
      for (const q of body.results) {
        const text = decode(q.question).trim();
        if (done.has(text) || have.has(text)) continue;
        have.add(text);
        pool.push({
          category: decode(q.category),
          text,
          answer: decode(q.correct_answer),
          choices: [q.correct_answer, ...q.incorrect_answers].map(decode),
        });
      }
      pools.set(category, pool);
      return;
    }
  })().finally(() => inflight.delete(category));

  inflight.set(category, job);
  return job;
}

/** Start filling the pool early, e.g. when the page opens, so the first round starts instantly. */
export function prefetchQuestions(category = CARTOON_CATEGORY_ID) {
  if ((pools.get(category)?.length ?? 0) < BATCH / 2) refill(category).catch(() => undefined);
}

/**
 * `amount` questions the player hasn't seen this session.
 * Throws if Open Trivia DB can't supply them before `signal` aborts.
 */
export async function fetchQuestions(amount: number, category = CARTOON_CATEGORY_ID, signal?: AbortSignal): Promise<ApiQuestion[]> {
  const work = (async () => {
    for (let tries = 0; (pools.get(category)?.length ?? 0) < amount; tries++) {
      if (tries === 2) forget(); // nearly all questions played: allow repeats again
      if (tries === 3) throw new Error("Open Trivia DB has too few new questions");
      await refill(category);
    }
  })();

  if (signal) {
    await Promise.race([
      work,
      new Promise((_, reject) => {
        if (signal.aborted) reject(signal.reason);
        signal.addEventListener("abort", () => reject(signal.reason));
      }),
    ]);
  } else {
    await work;
  }

  const pool = pools.get(category)!;
  const round = pool.splice(0, amount);
  markSeen(round.map((q) => q.text));
  prefetchQuestions(category); // top up quietly for the next round
  return round;
}
