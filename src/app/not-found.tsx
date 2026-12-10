import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-svh flex-col items-start justify-center px-6 md:px-16">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">This page doesn&rsquo;t exist or has moved.</p>
      <Link href="/" className="mt-6 text-cyan underline underline-offset-4">
        Back to home
      </Link>
    </main>
  );
}
