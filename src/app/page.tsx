import { site } from "@/lib/site";

export default function Home() {
  return (
    <main id="main" className="flex min-h-svh flex-col items-start justify-center px-6 md:px-16">
      <h1 className="text-5xl font-semibold tracking-tight md:text-8xl">{site.name}</h1>
      <p className="mt-4 text-xl text-ice md:text-2xl">{site.title}</p>
      <p className="mt-6 max-w-xl text-muted">{site.description}</p>
    </main>
  );
}
