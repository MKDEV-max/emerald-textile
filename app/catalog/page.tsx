import type { Metadata } from "next";
import { Media } from "@/components/Media";
import { CATEGORIES } from "@/lib/data/categories";
import { textileImage } from "@/lib/data/images";
import { PRODUCTS } from "@/lib/data/products";
import { formatPrice } from "@/lib/format";
import { siteUrl } from "@/lib/site";
import { CategoryNav } from "./CategoryNav";
import s from "./catalog.module.css";

export const metadata: Metadata = {
  title: "Каталог",
  description: "Постельное бельё, полотенца, скатерти и пледы Emerald Textile.",
  alternates: { canonical: siteUrl("/catalog") },
};

export default function CatalogPage() {
  return (
    <section className={`container ${s.catalog}`}>
      <h1>Каталог</h1>
      <CategoryNav categories={CATEGORIES.map(({ slug, name }) => ({ slug, name }))} />
      <ul className={s.grid} aria-label="Товары">
        {PRODUCTS.map((product) => (
          <li key={product.slug} data-category={product.category} className={s.card}>
            <Media
              image={product.photos?.[0] ?? textileImage(product.weave, product.colors[0], "swatch")}
              ratio="4 / 5"
              sizes="(max-width: 479px) 92vw, (max-width: 1023px) 46vw, (max-width: 1279px) 30vw, 23vw"
            />
            <h2>{product.name}</h2>
            <p>{product.material} · {product.composition}</p>
            <span>{formatPrice(Math.min(product.price, ...product.sizes.map(({ price }) => price ?? product.price)))}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
