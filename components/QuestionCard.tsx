import type { ReactNode } from "react";
import Mascot, { type Mood } from "./Mascot";

type Props = {
  category: string;
  text: string;
  /** How the mascot reacts: idle before answering, then happy or sad. */
  mood?: Mood;
  /** The answer buttons. */
  children: ReactNode;
};

/** A question with its category tag, the mascot and a 2 × 2 grid of answers. Flips in when it mounts. */
export default function QuestionCard({ category, text, mood = "idle", children }: Props) {
  return (
    <div className="qcard">
      <div className="qhead">
        <div>
          <span className="cat">{category}</span>
          <p className="q">{text}</p>
        </div>
        <Mascot mood={mood} size={96} />
      </div>
      <div className="opts">{children}</div>
    </div>
  );
}
