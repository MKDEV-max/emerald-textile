import type { Metadata } from "next";
import Link from "next/link";
import { Media } from "@/components/Media";
import { CATEGORIES } from "@/lib/data/categories";
import { PHOTOS } from "@/lib/data/images";
import { siteUrl } from "@/lib/site";
import s from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: siteUrl("/") } };

export default function HomePage() {
  return (
    <>
      <section className={s.hero} aria-labelledby="hero">
        <div className={s.heroCopy}>
          <div>
            <h1 id="hero">Текстиль для дома</h1>
            <p>Хлопок, лён и мягкие фактуры для спальни, ванной и неспешных вечеров дома.</p>
            <Link href="/catalog" className="button">Смотреть каталог</Link>
          </div>
        </div>
        <Media image={PHOTOS.bedroomTall} className={s.heroPhoto} sizes="(max-width: 767px) 100vw, 58vw" priority />
      </section>

      <section className={`container ${s.categories}`} aria-labelledby="categories">
        <h2 id="categories">Категории</h2>
        <div className={s.categoryGrid}>
          {CATEGORIES.map(({ slug, name, hero }) => (
            <Link key={slug} href={`/catalog#${slug}`} className={s.category}>
              <Media image={{ ...hero, alt: "" }} ratio="4 / 5" sizes="(max-width: 1023px) 46vw, 23vw" />
              <span>{name}<span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className={s.about} aria-labelledby="about">
        <div className={`container ${s.aboutInner}`}>
          <Media image={PHOTOS.cropLaceBed} ratio="5 / 4" sizes="(max-width: 767px) 92vw, 46vw" />
          <div className={s.aboutCopy}>
            <h2 id="about">О бренде</h2>
            <p>В Emerald Textile мы ценим материалы, к которым приятно прикасаться, и детали, которые хочется рассматривать. Натуральный хлопок, лён, аккуратная стёжка и тонкое кружево задают характер нашим вещам.</p>
            <p>Спокойные оттенки и выразительные фактуры легко сочетаются между собой и оставляют в интерьере место для вашего вкуса.</p>
          </div>
        </div>
      </section>
    </>
  );
}
