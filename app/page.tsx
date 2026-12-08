import Game from "./Game";

export default function Home() {
  return (
    <>
      <header className="top">
        <h1 className="logo">Marquee Trivia</h1>
        <p>Five questions. Pick a category. Play.</p>
      </header>
      <main>
        <div className="marquee">
          <Game />
        </div>
        <p className="foot">Keys 1 to 4 answer, Enter moves on.</p>
      </main>
    </>
  );
}
