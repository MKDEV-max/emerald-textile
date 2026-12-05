"use client";

import { useSyncExternalStore } from "react";
import s from "./catalog.module.css";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function CategoryNav({ categories }: { categories: { slug: string; name: string }[] }) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const selected = categories.some(({ slug }) => slug === hash) ? hash : "all";
  return (
    <nav className={s.nav} aria-label="Категории товаров">
      {[{ slug: "all", name: "Все товары" }, ...categories].map(({ slug, name }) => (
        <a key={slug} id={slug} href={`#${slug}`} aria-current={selected === slug ? "true" : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
