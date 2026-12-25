# Wuko

Accessible React components themed with CSS variables. Dark by default, light with one attribute.

Docs and live examples: [wuko.dev](https://www.wuko.dev)

## Install

```bash
npm install wuko-ui
```

Add the theme to the stylesheet where you import Tailwind v4:

```css
@import "tailwindcss";
@import "wuko-ui/theme.css";
```

## Use

```tsx
import { Button } from "wuko-ui";

export default function Page() {
  return <Button>Save changes</Button>;
}
```

Every component is exported from `wuko-ui`, and each is also available on its own path, for example `wuko-ui/button`.

## Without Tailwind

Import the ready-made stylesheet once instead of the theme:

```tsx
import "wuko-ui/styles.css";
```

It includes a CSS reset. Tailwind class names passed to `className` have no effect in this mode.

## Theming

Colors are CSS variables such as `--wuko-accent`. Override them at any scope. Light mode is `data-theme="light"` on `<html>`. See the [Theming guide](https://www.wuko.dev/docs/guides/theming).

## Requirements

React 19. Tailwind v4 for the recommended setup.

## License

MIT
