type Props = {
  /** 1-based number of the question on screen. */
  current: number;
  total: number;
  score: number;
};

/** Question count, progress and the running score, shown for the whole round. */
export default function ScoreBar({ current, total, score }: Props) {
  return (
    <div className="hud">
      <span>Question <b>{current}</b> of {total}</span>
      <div className="prog" aria-hidden="true">
        <i style={{ width: `${(Math.min(current, total) / total) * 100}%` }} />
      </div>
      <span className="score-pill" aria-live="polite">Score <b>{score}</b></span>
    </div>
  );
}
