import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-4">
      <p className="text-xs uppercase tracking-[0.24em] text-accent">404</p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold">
        Nothing here.
      </h1>
      <Link href="/" className="mt-6 text-accent hover:brightness-110">
        ← Back home
      </Link>
    </main>
  );
}
