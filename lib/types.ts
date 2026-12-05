export type CategorySlug = "bathroom" | "bedroom" | "dining" | "living";

export type Weave =
  | "terry"
  | "waffle"
  | "linen"
  | "satin"
  | "knit"
  | "quilt"
  | "crinkle"
  | "herringbone";

export type ColorKey =
  | "white"
  | "milk"
  | "beige"
  | "sand"
  | "taupe"
  | "walnut"
  | "sage"
  | "emerald";

export type CareKey =
  | "wash30"
  | "wash40"
  | "noBleach"
  | "dryFlat"
  | "noTumble"
  | "tumbleLow"
  | "ironLow"
  | "ironMid"
  | "noDryClean";

export interface ImageAsset {
  src: string;
  alt: string;
  /** Тип кадра по брендбуку: интерьер, лайфстайл, фактура, пакшот, деталь */
  kind: "interior" | "lifestyle" | "macro" | "packshot" | "detail";
}

export interface Category {
  slug: CategorySlug;
  name: string;
  hero: ImageAsset;
}

export interface ProductSize {
  label: string;
  /** Цена для размера; если не указана — базовая цена товара */
  price?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  collection: string;
  /** Отображаемое название материала и значение фильтра */
  material: string;
  /** Ключ на странице «Материалы» */
  materialSlug: string;
  composition: string;
  weave: Weave;
  price: number;
  oldPrice?: number;
  colors: ColorKey[];
  sizes: ProductSize[];
  short: string;
  description: string;
  features: { label: string; value: string }[];
  care: CareKey[];
  stock: number;
  bestseller?: boolean;
  newArrival?: boolean;
  /** Реальные фотографии из брендбука, которые показываются первыми */
  photos?: ImageAsset[];
  popularity: number;
  createdAt: string;
}
