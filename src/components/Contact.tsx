import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-10 pt-24 md:px-16 md:pt-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">Contact</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">Get in touch.</h2>
      <p className="mt-6 max-w-xl text-muted md:text-lg">
        Open to freelance work, collaborations, and professional opportunities.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a href={`mailto:${site.email}`} className="rounded-full bg-cyan px-7 py-3.5 text-sm font-semibold text-bg transition hover:bg-ice">
          {site.email}
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-cyan hover:text-cyan"
        >
          GitHub
        </a>
      </div>
      <footer className="mt-24 border-t border-white/10 pt-6 text-sm text-muted">
        &copy; {new Date().getFullYear()} {site.name}
      </footer>
    </section>
  );
}
