"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORIES, QUESTIONS, type Category } from "@/lib/questions";
import { fetchQuestions, prefetchQuestions } from "@/lib/opentdb";
import AnswerButton, { type AnswerState } from "@/components/AnswerButton";
import CategoryPicker from "@/components/CategoryPicker";
import Mascot from "@/components/Mascot";
import Feedback from "@/components/Feedback";
import QuestionCard from "@/components/QuestionCard";
import ResultCard from "@/components/ResultCard";
import ScoreBar from "@/components/ScoreBar";

const ROUND = 5;
/** The category picker only appears when there is something to pick. */
const choosable = CATEGORIES.length > 1;

type RoundQuestion = { category: string; text: string; answer: string; options: string[] };

function shuffle<T>(items: readonly T[]): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Offline fallback: a round from the questions bundled with the game. */
function localRound(category: Category): RoundQuestion[] {
  return shuffle(QUESTIONS.filter((q) => q.category === category))
    .slice(0, ROUND)
    .map((q) => ({ category: q.category, text: q.text, answer: q.choices[0], options: shuffle(q.choices) }));
}

/** A round from Open Trivia DB, or the local questions if it can't be reached in time. */
async function loadRound(category: Category): Promise<{ questions: RoundQuestion[]; online: boolean }> {
  const timeout = AbortSignal.timeout(20000);
  try {
    const fetched = await fetchQuestions(ROUND, undefined, timeout);
    return {
      questions: fetched.map((q) => ({ category: q.category, text: q.text, answer: q.answer, options: shuffle(q.choices) })),
      online: true,
    };
  } catch {
    return { questions: localRound(category), online: false };
  }
}

export default function Game() {
  const [category, setCategory] = useState<Category>(CATEGORIES[0]);
  const [phase, setPhase] = useState<"pick" | "play" | "done">("pick");
  const [questions, setQuestions] = useState<RoundQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [online, setOnline] = useState(true);
  const firstAnswer = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const playAgain = useRef<HTMLButtonElement>(null);

  // The last category lives in the browser, so read it after the first render.
  // Also start fetching questions now, so the first round is ready when the player presses Start.
  useEffect(() => {
    prefetchQuestions();
    try {
      const saved = localStorage.getItem("mt-cat") as Category | null;
      if (saved && CATEGORIES.includes(saved)) setCategory(saved);
    } catch {}
  }, []);

  const question = questions[index];
  const answered = picked !== null;
  const correct = answered && question ? question.options[picked] === question.answer : null;

  // Move focus to whatever the player needs next.
  useEffect(() => {
    if (phase === "play") (answered ? nextButton : firstAnswer).current?.focus({ preventScroll: true });
    if (phase === "done") playAgain.current?.focus({ preventScroll: true });
  }, [phase, answered, index]);

  function pickCategory(c: Category) {
    setCategory(c);
    try {
      localStorage.setItem("mt-cat", c);
    } catch {}
  }

  async function start() {
    if (loading) return;
    setLoading(true);
    const round = await loadRound(category);
    setLoading(false);
    setOnline(round.online);
    setQuestions(round.questions);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setPhase("play");
  }

  function choose(k: number) {
    if (!question || answered) return;
    setPicked(k);
    if (question.options[k] === question.answer) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setPicked(null);
    } else {
      setPhase("done");
    }
  }

  // Keys 1–4 answer while a question is open.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (phase !== "play" || answered || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key)) choose(Number(e.key) - 1);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (phase === "pick") {
    return (
      <section className="board">
        <div className="hero">
          <Mascot mood="happy" size={130} />
          <h2>{choosable ? "Lights up. Pick your stage." : "Lights up. Showtime."}</h2>
        </div>
        <p className="lead">
          Five questions from {choosable ? "one category" : category}. Tap an answer to see if you got it right.
        </p>
        {choosable && <CategoryPicker options={CATEGORIES} value={category} onChange={pickCategory} />}
        <button className="go" onClick={start} disabled={loading} aria-busy={loading}>
          {loading ? "Loading questions…" : "Start the show"}
        </button>
      </section>
    );
  }

  if (phase === "done") {
    return (
      <section className="board">
        <ScoreBar current={questions.length} total={questions.length} score={score} />
        <ResultCard
          score={score}
          total={questions.length}
          category={category}
          onPlayAgain={start}
          loading={loading}
          onChangeCategory={choosable ? () => setPhase("pick") : undefined}
          playAgainRef={playAgain}
        />
      </section>
    );
  }

  function stateOf(k: number): AnswerState {
    if (!answered) return "idle";
    if (question.options[k] === question.answer) return "right";
    if (k === picked) return "wrong";
    return "dim";
  }

  return (
    <section className="board">
      <ScoreBar current={index + 1} total={questions.length} score={score} />
      <QuestionCard key={index} category={question.category} text={question.text} mood={correct === null ? "idle" : correct ? "happy" : "sad"}>
        {question.options.map((o, k) => (
          <AnswerButton
            key={`${index}-${k}`}
            ref={k === 0 ? firstAnswer : undefined}
            number={k + 1}
            label={o}
            state={stateOf(k)}
            disabled={answered}
            onPick={() => choose(k)}
          />
        ))}
      </QuestionCard>
      {!online && index === 0 && !answered && (
        <p className="offline">Couldn't reach Open Trivia DB, so this round uses the game's own questions.</p>
      )}
      <div className="row">
        <Feedback correct={correct} answer={question.answer} />
        {answered && (
          <button ref={nextButton} className="go" style={{ margin: 0 }} onClick={next}>
            {index + 1 < questions.length ? "Next question" : "See my score"}
          </button>
        )}
      </div>
    </section>
  );
}
