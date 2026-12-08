type Props<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

/** A row of pill toggles; exactly one is pressed. */
export default function CategoryPicker<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <>
      <div className="label" id="cat-label">Category</div>
      <div className="chips" role="group" aria-labelledby="cat-label">
        {options.map((c) => (
          <button key={c} className="chip" aria-pressed={c === value} onClick={() => onChange(c)}>
            {c}
          </button>
        ))}
      </div>
    </>
  );
}
