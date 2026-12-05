import Link from "next/link";
import { assetPath } from "@/lib/site";
import { Logo } from "./Logo";
import s from "./Header.module.css";

export function Header() {
  const catalogHref = assetPath(process.env.NEXT_PUBLIC_BASE_PATH ? "/catalog/" : "/catalog");

  return (
    <header className={s.header}>
      <div className={`container ${s.inner}`}>
        <Link href="/"><Logo variant="wordmark" height={10} /></Link>
        <nav aria-label="Основная навигация" className={s.nav}>
          <Link href="/">Главная</Link>
          <a href={catalogHref}>Каталог</a>
        </nav>
      </div>
    </header>
  );
}
