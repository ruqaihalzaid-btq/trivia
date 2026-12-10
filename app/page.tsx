import Game from "./Game";
import Tilt from "@/components/Tilt";

export default function Home() {
  return (
    <>
      <header className="top">
        <h1 className="logo">Marquee Trivia</h1>
        <p>Five questions about cartoons and animation.</p>
      </header>
      <main>
        <Tilt className="marquee">
          <Game />
        </Tilt>
        <p className="foot">
          Keys 1 to 4 answer, Enter moves on. Questions from{" "}
          <a href="https://opentdb.com" target="_blank" rel="noreferrer">Open Trivia DB</a>, licensed{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
        </p>
      </main>
    </>
  );
}
