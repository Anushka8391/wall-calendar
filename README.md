# Interactive Wall Calendar

A wall-calendar component built with Next.js, TypeScript and Tailwind CSS.

**Live demo:** https://wall-calendar-beta-sooty.vercel.app/

## Features

- Month and year navigation with slide animations
- Single-date and date-range selection
- Notes attached to a date (the start of a range), plus general notes
- A different header photo for each month (Unsplash)
- Notes saved in the browser with `localStorage`

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, date-fns

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm test
npm run lint
npm run build
```

## Limitations

- There is no backend: notes stay in one browser and are not synced.
