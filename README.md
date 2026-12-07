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

## Выкладка на хостинг Reg.ru

После каждого изменения в `main` GitHub Actions (`.github/workflows/deploy-regru.yml`)
собирает сайт и загружает папку `dist/` на хостинг по FTP.
Нужны секреты репозитория (Settings → Secrets and variables → Actions):
`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR` (папка сайта на хостинге, с `/` в конце).
Пока секретов нет, выкладка пропускается. Если хостинг не поддерживает FTPS,
добавьте переменную (вкладка Variables) `FTP_PROTOCOL` = `ftp`.
`public/.htaccess` — настройки Apache на хостинге (www, сжатие, кэш).
