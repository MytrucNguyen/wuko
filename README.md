# Wuko

A small library of accessible React components, themed with one CSS file.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com)

Wuko is distributed via the [shadcn registry](https://ui.shadcn.com/docs/registry) model. Components install as source code into your project. A shared CSS variable layer themes everything.

## Install

One command, from the root of a React project that uses Tailwind v4:

```bash
npx shadcn@latest add https://www.wuko.dev/r/button.json
```

That is the whole setup. It copies the component into your project, installs the packages it needs, and, the first time, adds Wuko's theme and base styles. If the project has no `components.json` yet, the CLI offers to create one.

`shadcn` here is only the installer. Nothing from shadcn/ui is added to your app.

### Shorter commands (optional)

Add Wuko to the `registries` in your `components.json`:

```json
{
  "registries": {
    "@wuko": "https://www.wuko.dev/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn@latest add @wuko/button @wuko/input @wuko/card
```

## Quick start

```tsx
import { Button } from "@/components/ui/button";

export default function App() {
  return <Button variant="primary">Click me</Button>;
}
```

## What's included

- `@wuko/theme` — light and dark design tokens (`--wuko-bg`, `--wuko-accent`, etc.)
- `@wuko/base` — body-level styling that applies the tokens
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