"use client";

export default function Error({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="page-shell flex min-h-[70svh] flex-col justify-center gap-6 py-16">
      <p className="kicker">Taqi Naqvi</p>
      <h1 className="type-heading">This page needs a refresh.</h1>
      <p className="type-body max-w-xl text-muted">
        Something interrupted the page. You can try again without leaving the
        site.
      </p>
      <button type="button" onClick={() => retry()} className="btn">
        Try again
      </button>
    </main>
  );
}
