# Wuko

A small library of accessible React components, themed with one CSS file.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com)

Wuko is one npm package. Import the components you need; a shared layer of CSS variables themes all of them.

## Install

```bash
npm install wuko
```

Add the theme to the stylesheet where you import Tailwind v4:

```css
@import "tailwindcss";
@import "wuko/theme.css";
```

That is the whole setup. Not using Tailwind? Import `wuko/styles.css` once instead; see the [installation guide](https://www.wuko.dev/docs/installation).

## Quick start

```tsx
import { Button } from "wuko";

export default function App() {
  return <Button variant="primary">Click me</Button>;
}
```

## What's included

- `wuko/theme.css` — light and dark design tokens (`--wuko-bg`, `--wuko-accent`, etc.) and the base styles
- `wuko/styles.css` — everything pre-built, for apps without Tailwind
- 61 components: accordion, alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, button, button-group, calendar, card, carousel, chart, checkbox, checkbox-cards, code-block, collapsible, combobox, command, context-menu, data-list, data-table, date-picker, date-range-picker, dialog, dropdown-menu, empty-state, field, file-upload, hover-card, input, input-group, input-otp, kbd, menubar, modal, native-select, navbar, navigation-menu, page-header, pagination, popover, progress, radio-cards, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner, table, tabs, textarea, toast, toggle, toggle-group, tooltip

See [wuko.dev](https://wuko.dev) for the full component reference.

## Local development

```bash
pnpm install
pnpm -F docs dev
```

Docs site at `http://localhost:3000`. For component sandbox stories, `pnpm -F docs storybook` runs on `http://localhost:6006`.

## License

MIT © Mytruc Nguyen