import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <div className="max-w-2xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Petaluma, California
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
          Constellation Sonoma
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          A full-service agency helping nonprofits, arts organizations and small
          businesses grow and thrive. We bring the strategy, design and
          technology once reserved for Fortune 500 companies to the
          organizations that make our communities what they are.
        </p>
        <p className="mt-10 text-sm text-slate-500">
          Our new site is on its way.
        </p>
      </div>
    </main>
  );
}
