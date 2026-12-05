import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container" style={{ paddingBlock: "var(--section)" }}>
      <h1>Страница не найдена</h1>
      <p style={{ marginTop: "var(--space-5)" }}><Link href="/catalog" className="button">В каталог</Link></p>
    </section>
  );
}
