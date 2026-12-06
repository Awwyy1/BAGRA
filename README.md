# БАГРАТ — сайт барбершопа

Одностраничный сайт на React + Vite + Tailwind CSS.

## Запуск

```bash
npm install
npm run dev      # локально на http://localhost:3000
npm run build    # сборка в папку dist/
```

## Где что лежит

- `sections/` — блоки страницы (Hero, About, Services, Masters, Gallery, Contact)
- `components/` — навигация, меню, курсор
- `public/images/` — фотографии (формат `.webp`)
- `index.css` — общие стили и подключение Tailwind
- `site.ts` — телефон, адрес, ссылка на запись, соцсети (используются на сайте и в разметке для поисковиков)
- `public/og-image.jpg` — картинка превью ссылки в мессенджерах
- `public/robots.txt`, `public/sitemap.xml` — файлы для поисковиков

## SEO

При сборке (`npm run build`) страница заранее рендерится в готовый HTML
(плагин `prerender` в `vite.config.ts` + `entry-server.tsx`), чтобы Яндекс и Google
видели весь текст без выполнения JavaScript. Разметка schema.org (BarberShop)
собирается в `components/StructuredData.tsx` из прайса, поэтому цены в ней всегда актуальны.
