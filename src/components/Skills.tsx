import { skillGroups } from "@/lib/skills";
import Tilt from "./Tilt";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24 md:px-16 md:py-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">Skills</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
        Areas I work in and the tools I use.
      </h2>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Tilt key={g.title} className="p-6 md:p-8">
            <p className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-xl font-semibold">{g.title}</h3>
            <ul className="mt-6">
              {g.items
                .filter((s) => s.confirmed)
                .map((s) => (
                  <li key={s.name} className="border-b border-white/5 py-3 text-muted transition-colors hover:text-ice">
                    {s.name}
                  </li>
                ))}
            </ul>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
