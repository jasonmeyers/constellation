import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16 text-slate-100">
      <div className="w-full max-w-2xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          404
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          The page you're looking for doesn't exist or has moved. Head back
          home, or send us a note and we'll help you find what you need.
        </p>
        <div className="mt-8 flex justify-center gap-6 text-sm">
          <Link
            to="/"
            className="text-slate-300 underline-offset-4 hover:underline">
            Back to home
          </Link>
          <Link
            to="/contact"
            className="text-slate-300 underline-offset-4 hover:underline">
            Contact us
          </Link>
        </div>

        {/* Placeholder: contact form goes here */}
        <section
          aria-label="Contact form"
          className="mt-12 rounded-lg border border-dashed border-slate-700 px-6 py-10 text-sm text-slate-500">
          Contact form coming soon.
        </section>
      </div>
    </main>
  );
}
