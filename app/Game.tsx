"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORIES, QUESTIONS, type Category } from "@/lib/questions";

const TIME = 20;
const LENGTH = 10;
const RING = 2 * Math.PI * 24;

type Pick = "Mix" | Category;
type RoundQuestion = { category: Category; text: string; answer: string; options: string[] };
type LogEntry = { text: string; answer: string; you: string | null; ok: boolean; points: number };
type Game = {
  questions: RoundQuestion[];
  index: number;
  score: number;
  streak: number;
  maxStreak: number;
  fiftyLeft: boolean;
  log: LogEntry[];
};

function shuffle<T>(items: readonly T[]): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function verdict(right: number, total: number) {
  if (right === total) return "A perfect show. Take a bow.";
  if (right >= 7) return "Standing ovation.";
  if (right >= 4) return "Solid performance.";
  return "The understudy has a lot to learn.";
}

export default function Game() {
  const [category, setCategory] = useState<Pick>("Mix");
  const [best, setBest] = useState<Partial<Record<Pick, number>>>({});
  const [phase, setPhase] = useState<"home" | "play" | "done">("home");
  const [game, setGame] = useState<Game | null>(null);
  const [left, setLeft] = useState(TIME);
  const [picked, setPicked] = useState<number | null>(null); // -1 means time ran out
  const [hidden, setHidden] = useState<number[]>([]);
  const [prevBest, setPrevBest] = useState<number | undefined>(undefined);
  const firstOption = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);

  // Saved settings live in the browser, so read them after the first render.
  useEffect(() => {
    setCategory(load<Pick>("mt-cat", "Mix"));
    setBest(load("mt-best", {}));
  }, []);

  const answered = picked !== null;
  const question = game?.questions[game.index];

  // Count down while a question is open.
  useEffect(() => {
    if (phase !== "play" || answered) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [phase, answered, game?.index]);

  useEffect(() => {
    if (phase === "play" && !answered && left === 0) choose(-1);
  });

  useEffect(() => {
    if (phase !== "play") return;
    if (answered) nextButton.current?.focus({ preventScroll: true });
    else firstOption.current?.focus({ preventScroll: true });
  }, [phase, answered, game?.index]);

  function pickCategory(c: Pick) {
    setCategory(c);
    save("mt-cat", c);
  }

  function openQuestion() {
    setLeft(TIME);
    setPicked(null);
    setHidden([]);
  }

  function start() {
    const pool = category === "Mix" ? QUESTIONS : QUESTIONS.filter((q) => q.category === category);
    const questions = shuffle(pool)
      .slice(0, LENGTH)
      .map((q) => ({ category: q.category, text: q.text, answer: q.choices[0], options: shuffle(q.choices) }));
    setGame({ questions, index: 0, score: 0, streak: 0, maxStreak: 0, fiftyLeft: true, log: [] });
    openQuestion();
    setPhase("play");
  }

  function choose(k: number) {
    if (!game || !question || answered || hidden.includes(k)) return;
    const ok = k >= 0 && question.options[k] === question.answer;
    const streak = ok ? game.streak + 1 : 0;
    const points = ok ? 100 + left * 5 + (streak >= 3 ? 50 : 0) : 0;
    setPicked(k);
    setGame({
      ...game,
      score: game.score + points,
      streak,
      maxStreak: Math.max(game.maxStreak, streak),
      log: [...game.log, { text: question.text, answer: question.answer, you: k >= 0 ? question.options[k] : null, ok, points }],
    });
  }

  function applyFifty() {
    if (!game || !question || !game.fiftyLeft || answered) return;
    const wrong = question.options.map((_, k) => k).filter((k) => question.options[k] !== question.answer);
    setHidden(shuffle(wrong).slice(0, 2));
    setGame({ ...game, fiftyLeft: false });
  }

  function next() {
    if (!game) return;
    if (game.index + 1 < game.questions.length) {
      setGame({ ...game, index: game.index + 1 });
      openQuestion();
      return;
    }
    const before = best[category];
    setPrevBest(before);
    if (before == null || game.score > before) {
      const updated = { ...best, [category]: game.score };
      setBest(updated);
      save("mt-best", updated);
    }
    setPhase("done");
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (phase !== "play" || answered || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key)) choose(Number(e.key) - 1);
      else if (e.key === "f" || e.key === "F") applyFifty();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (phase === "home" || !game || !question) {
    const b = best[category];
    return (
      <section className="board" aria-live="polite">
        <h2>Lights up. Pick your stage.</h2>
        <p className="lead">
          Answer fast for more points, and keep a streak going for a bonus. You get one 50/50 per game to clear away
          two wrong answers.
        </p>
        <div className="label" id="cl">Category</div>
        <div className="chips" role="group" aria-labelledby="cl">
          {(["Mix", ...CATEGORIES] as Pick[]).map((c) => (
            <button key={c} className="chip" aria-pressed={c === category} onClick={() => pickCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <button className="go" onClick={start}>Start the show</button>
        <p className="best">
          {b != null ? <>Your best in {category}: <b>{b}</b> points</> : "No best score in this category yet."}
        </p>
      </section>
    );
  }

  if (phase === "done") {
    const right = game.log.filter((l) => l.ok).length;
    const isBest = prevBest == null || game.score > prevBest;
    return (
      <section className="board" aria-live="polite">
        <h2>{verdict(right, game.log.length)}</h2>
        <div className="big">{game.score}</div>
        <div className="stats">
          <span><b>{right} / {game.log.length}</b>correct</span>
          <span><b>{game.maxStreak}</b>best streak</span>
          <span><b>{isBest ? "New best!" : prevBest}</b>{isBest ? `in ${category}` : `previous best in ${category}`}</span>
        </div>
        <div className="row" style={{ margin: "0 0 22px" }}>
          <button className="go" style={{ margin: 0 }} onClick={start}>Play again</button>
          <button className="ghost" onClick={() => setPhase("home")}>Change category</button>
        </div>
        <ul className="review">
          {game.log.map((l, i) => (
            <li key={i} className={l.ok ? "y" : "n"}>
              {l.text}
              <small>
                {l.ok
                  ? `${l.answer}, +${l.points}`
                  : `Answer: ${l.answer}. ${l.you ? `You said ${l.you}.` : "Ran out of time."}`}
              </small>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const last = game.log[game.log.length - 1];
  let note = "";
  if (answered && last) {
    if (last.ok) note = `Correct! +${last.points} points${game.streak >= 3 ? " with streak bonus" : ""}.`;
    else if (picked === -1) note = `Time's up. The answer was ${question.answer}.`;
    else note = `Not quite. The answer was ${question.answer}.`;
  }

  return (
    <section className="board" aria-live="polite">
      <div className="hud">
        <span>Question <b>{game.index + 1}</b> of {game.questions.length}</span>
        <div className="prog" aria-hidden="true">
          <i style={{ width: `${(game.index / game.questions.length) * 100}%` }} />
        </div>
        <span>Score <b>{game.score}</b></span>
        <span>Streak <b>{game.streak}</b></span>
        <div className="clock" aria-label="Time left">
          <svg viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="var(--line)" strokeWidth="6" />
            <circle
              className="fill" cx="28" cy="28" r="24" fill="none" strokeWidth="6" strokeLinecap="round"
              stroke={left <= 5 ? "var(--bad)" : "var(--acc)"}
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - left / TIME)}
            />
          </svg>
          <span>{left}</span>
        </div>
      </div>
      <span className="cat">{question.category}</span>
      <p className="q">{question.text}</p>
      <div className="opts">
        {question.options.map((o, k) => {
          let cls = "opt";
          if (answered && o === question.answer) cls += " right";
          else if (answered && k === picked) cls += " wrong";
          else if (hidden.includes(k)) cls += " gone";
          return (
            <button
              key={`${game.index}-${k}`}
              ref={k === 0 ? firstOption : undefined}
              className={cls}
              disabled={answered || hidden.includes(k)}
              onClick={() => choose(k)}
            >
              <kbd>{k + 1}</kbd>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
      <div className="row">
        <button className="ghost" disabled={!game.fiftyLeft || answered} onClick={applyFifty}>50/50</button>
        <p className={`note ${answered ? (last?.ok ? "ok" : "no") : ""}`}>{note}</p>
        {answered && (
          <button ref={nextButton} className="go" onClick={next}>
            {game.index + 1 < game.questions.length ? "Next" : "See results"}
          </button>
        )}
      </div>
    </section>
  );
}
