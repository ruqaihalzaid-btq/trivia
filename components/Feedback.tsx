type Props = {
  /** null before the player answers. */
  correct: boolean | null;
  answer: string;
};

/** The line under the answers that says whether the pick was right. */
export default function Feedback({ correct, answer }: Props) {
  if (correct === null) return <p className="note" aria-live="polite" />;
  return (
    <p className={`note ${correct ? "ok" : "no"}`} aria-live="polite">
      {correct ? "Correct! +1 point." : `Not quite. The answer was ${answer}.`}
    </p>
  );
}
