import { projects } from "@/lib/projects";

export default function Projects() {
  const shown = projects.filter((p) => p.confirmed);
  if (shown.length === 0) return null;

  return (
    <section id="projects" className="px-6 py-24 md:px-16 md:py-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">Projects</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">Selected work.</h2>
      <div className="mt-14">
        {shown.map((p, i) => (
          <article key={p.name} className="group grid gap-6 border-t border-white/15 py-10 md:grid-cols-12 md:gap-10">
            <p className="text-xs text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
            <div className="md:col-span-6">
              <h3 className="text-3xl font-semibold tracking-tight transition-colors group-hover:text-cyan md:text-5xl">
                {p.name}
              </h3>
              <p className="mt-4 text-muted md:text-lg">{p.description}</p>
            </div>
            <div className="md:col-span-5">
              <ul className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-ice">
                    {t}
                  </li>
                ))}
              </ul>
              {p.links.length > 0 && (
                <div className="mt-6 flex gap-6 text-sm">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 text-cyan underline-offset-4 hover:underline"
                    >
                      {l.label} &#8599;
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
        <div className="border-t border-white/15" />
      </div>
    </section>
  );
}
