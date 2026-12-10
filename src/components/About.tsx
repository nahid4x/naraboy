import { about } from "@/lib/about";

export default function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-16 md:py-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">About</p>
      <div className="mt-4 grid gap-12 md:grid-cols-12 md:gap-16">
        <h2 className="text-3xl font-semibold tracking-tight md:col-span-5 md:text-5xl">{about.heading}</h2>
        <div className="md:col-span-7">
          <div className="grid gap-5 text-muted md:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 border-t border-white/15">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 border-b border-white/5 py-4 md:grid-cols-3">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">{f.label}</dt>
                <dd className="md:col-span-2">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
