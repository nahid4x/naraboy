import { site } from "@/lib/site";
import ContactForm from "./ContactForm";
import Tilt from "./Tilt";

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-10 pt-24 md:px-16 md:pt-32">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan">Contact</p>
      <div className="mt-4 grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Get in touch.</h2>
          <p className="mt-6 text-muted md:text-lg">
            Open to freelance work, collaborations, and professional opportunities.
          </p>
          <div className="mt-8 grid gap-3 text-sm">
            <a href={`mailto:${site.email}`} className="py-1 text-cyan underline-offset-4 hover:underline">
              {site.email}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 text-cyan underline-offset-4 hover:underline"
            >
              GitHub &#8599;
            </a>
          </div>
        </div>
        <Tilt outerClassName="md:col-span-7" className="p-6 md:p-10">
          <ContactForm />
        </Tilt>
      </div>
      <footer className="mt-24 border-t border-white/10 pt-6 text-sm text-muted">
        &copy; {new Date().getFullYear()} {site.name}
      </footer>
    </section>
  );
}
