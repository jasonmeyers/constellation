import { Link } from "@tanstack/react-router";

type LandingPageProps = {
  title: string;
};

export function LandingPage({ title }: LandingPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <div className="max-w-2xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Constellation Sonoma
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-10 text-sm text-slate-500">
          This page is on its way.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block text-sm text-slate-300 underline-offset-4 hover:underline">
          Back to home
        </Link>
      </div>
    </main>
  );
}
