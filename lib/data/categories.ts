import type { Category } from "../types";
import { PHOTOS, textureImage } from "./images";

export const CATEGORIES: Category[] = [
  {
    slug: "bathroom",
    name: "Ванная комната",
    hero: textureImage("terry-milk", "Крупный план махровой ткани молочного цвета: плотные мягкие петли"),
  },
  {
    slug: "bedroom",
    name: "Спальня",
    hero: PHOTOS.bedroomStory,
  },
  {
    slug: "dining",
    name: "Столовая",
    hero: PHOTOS.diningTable,
  },
  {
    slug: "living",
    name: "Гостиная",
    hero: PHOTOS.cropKnit,
  },
];
