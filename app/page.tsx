import Game from "./Game";

export default function Home() {
  return (
    <>
      <header className="top">
        <h1 className="logo">Marquee Trivia</h1>
        <p>Ten questions. Twenty seconds each. One 50/50.</p>
      </header>
      <main>
        <div className="marquee">
          <Game />
        </div>
        <p className="foot">Keys 1 to 4 answer, F uses 50/50, Enter moves on.</p>
      </main>
    </>
  );
}
