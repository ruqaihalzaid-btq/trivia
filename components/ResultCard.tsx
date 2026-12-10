import type { Ref } from "react";
import Mascot from "./Mascot";

type Props = {
  score: number;
  total: number;
  category: string;
  onPlayAgain: () => void;
  /** True while the next round is being fetched. */
  loading?: boolean;
  /** Leave out to hide the Change category button. */
  onChangeCategory?: () => void;
  playAgainRef?: Ref<HTMLButtonElement>;
};

function verdict(score: number, total: number) {
  if (score === total) return "A perfect show. Take a bow.";
  if (score >= total * 0.6) return "Standing ovation.";
  if (score >= total * 0.4) return "Solid performance.";
  return "The understudy has a lot to learn.";
}

/** End-of-round screen: verdict, final score and Play again. */
export default function ResultCard({ score, total, category, onPlayAgain, loading, onChangeCategory, playAgainRef }: Props) {
  return (
    <div className="result">
      <Mascot mood={score >= total / 2 ? "happy" : "sad"} size={150} />
      <div>
        <h2>{verdict(score, total)}</h2>
        <div className="big">{score} / {total}</div>
        <p className="lead">Your final score in {category}.</p>
      </div>
      <div className="row">
        <button ref={playAgainRef} className="go" style={{ margin: 0 }} onClick={onPlayAgain} disabled={loading} aria-busy={loading}>
          {loading ? "Loading…" : "Play again"}
        </button>
        {onChangeCategory && <button className="ghost" onClick={onChangeCategory}>Change category</button>}
      </div>
    </div>
  );
}
