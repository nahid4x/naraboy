import { services } from "@/lib/services";
import { site } from "@/lib/site";
import Tilt from "./Tilt";

export default function Services() {
  const shown = services.filter((s) => s.confirmed);
  if (shown.length === 0) return null;

  return (
    <section id="services" className="px-6 py-24 md:px-16 md:py-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">Services</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">How I can help.</h2>
      <div className="mt-14 grid gap-6">
        {shown.map((s, i) => (
          <Tilt key={s.name} className="grid gap-4 p-6 md:grid-cols-12 md:gap-10 md:p-8">
            <p className="text-xs text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="text-2xl font-semibold tracking-tight md:col-span-4 md:text-3xl">{s.name}</h3>
            <p className="text-muted md:col-span-5">{s.description}</p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(`Inquiry: ${s.name}`)}`}
              className="py-2 text-sm text-cyan underline-offset-4 hover:underline md:col-span-2 md:text-right"
            >
              Discuss this &rarr;
            </a>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
