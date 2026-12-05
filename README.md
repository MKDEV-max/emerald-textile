# Emerald Textile

Каталог домашнего текстиля с двумя страницами. Главная знакомит с брендом и категориями, а каталог показывает исходный ассортимент и цены. Данные и фотографии для витрины взяты из существующего проекта. Товарные данные демонстрационные.

Next.js 16 · React · TypeScript · App Router · CSS Modules

## Локальный запуск

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

## GitHub Pages

```sh
npm run build:pages
```

Экспорт создаётся в `out/` с базовым путём `/emerald-textile`. При публикации перенесите содержимое `out/` целиком, включая `.nojekyll`. Ссылки на категории используют фрагменты страницы, например `/emerald-textile/catalog/#bedroom`.

Дизайн-токены находятся в `app/tokens.css`, данные каталога — в `lib/data`. Inter и Noto Serif Display подключены локально. Лицензии шрифтов находятся в `app/fonts`.
