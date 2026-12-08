"use client";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="empty">
      <h1>Something went wrong</h1>
      <p>The kitchen hit a snag. Give it another try.</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </section>
  );
}
