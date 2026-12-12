import Tilt from "./Tilt";

export default function Esports() {
  return (
    <section id="esports" className="px-6 py-24 md:px-16 md:py-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">Esports</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
        Competitive gaming, outside of work.
      </h2>
      <Tilt outerClassName="mt-10 max-w-3xl" className="grid gap-6 p-8 text-muted md:text-lg">
        <p>PUBG Mobile player with Conqueror-rank FPP gameplay.</p>
        <p>Interested in esports coaching.</p>
      </Tilt>
    </section>
  );
}
