import type { ReactNode } from "react";

type Props = {
  category: string;
  text: string;
  /** The answer buttons. */
  children: ReactNode;
};

/** A question with its category tag and a 2 × 2 grid of answers. */
export default function QuestionCard({ category, text, children }: Props) {
  return (
    <div>
      <span className="cat">{category}</span>
      <p className="q">{text}</p>
      <div className="opts">{children}</div>
    </div>
  );
}
