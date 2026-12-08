import Link from "next/link";

export default function NotFound() {
  return (
    <section className="empty">
      <h1>Recipe not found</h1>
      <p>That dish isn&apos;t on the menu.</p>
      <p>
        <Link href="/">← Back to all recipes</Link>
      </p>
    </section>
  );
}
