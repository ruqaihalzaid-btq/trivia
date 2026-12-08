import type { Ref } from "react";

export type AnswerState = "idle" | "right" | "wrong" | "dim";

type Props = {
  /** Shown as the 1–4 keycap. */
  number: number;
  label: string;
  state?: AnswerState;
  disabled?: boolean;
  onPick: () => void;
  ref?: Ref<HTMLButtonElement>;
};

const SUFFIX: Record<AnswerState, string> = {
  idle: "",
  right: ", correct answer",
  wrong: ", your answer, wrong",
  dim: "",
};

/** One of the four answers to a question. */
export default function AnswerButton({ number, label, state = "idle", disabled, onPick, ref }: Props) {
  return (
    <button
      ref={ref}
      className={`opt${state === "idle" ? "" : ` ${state}`}`}
      disabled={disabled}
      onClick={onPick}
      aria-label={`${label}${SUFFIX[state]}`}
    >
      <kbd aria-hidden="true">{state === "right" ? "✓" : state === "wrong" ? "✗" : number}</kbd>
      <span>{label}</span>
    </button>
  );
}
