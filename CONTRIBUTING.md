# Contributing to Wuko

Wuko components are source files that people copy into their own projects, so every file has to stand on its own and read clearly to someone who has never seen this repo. These are the conventions every component follows. `pnpm -F docs check:conventions` enforces the ones a script can check.

## Adding a component

1. **Write the component** in `apps/docs/registry/default/ui/<name>.tsx`. One file per component; compound parts live in the same file.
2. **Register it** in `apps/docs/lib/registry/items.ts`: name, description, `dependencies` (every package the file imports), and `registryDependencies` (every other Wuko component it imports).
3. **Document it**: a page at `apps/docs/app/docs/components/<name>/page.tsx` with Installation, Usage, Props and Accessibility sections.
4. **List it** in the nav (`components/shell/nav-list.tsx`), the components index, and the README.
5. **It ships automatically.** The `wuko-ui` npm package is generated from the component files (`packages/wuko/scripts/sync.ts`), so a new component is exported from the package with no extra step. Run `pnpm -F wuko-ui build` to confirm it compiles.
6. **Check it**: `pnpm -F docs typecheck`, `lint`, `validate:registry` and `check:conventions` must all pass, and `pnpm -F wuko-ui build` must succeed.

## Component conventions

**Self-contained.** A file imports only React, its declared packages, and other Wuko components through `@/components/ui/<name>`. Each file carries its own `cn` helper; there is no shared utils file to install.

**`className` always wins.** `cn` runs through `tailwind-merge`, so a class passed by the consumer overrides a conflicting default. Put `className` last in every `cn(...)` call.

**Forward everything.** Components that render a DOM element use `React.forwardRef`, spread the remaining props onto that element, and set a `displayName`. Extend the element's own attribute type rather than inventing a prop list.

**Name props the way the platform does.** Controlled values are `value` and `onValueChange` (or `checked` / `onCheckedChange`, `open` / `onOpenChange`). Variants are string unions, not booleans.

**Mark client code.** A file that uses state, effects, context, or a client library starts with `"use client";`.

**Do not write a literal `asChild` attribute.** Write `{...{ asChild: true }}`. Tools that copy component source (the registry files are still generated) strip the literal form.

**Comment the why.** A short comment above a component says when to use it and anything surprising about it. Do not narrate what the code does.

## Styling conventions

**Tokens only.** Colors come from the `--wuko-*` role tokens (`bg-wuko-card`, `text-wuko-heading`). No hex values and no raw Tailwind palette colors. See `THEMING.md`.

**One highlight.** Hovered and focused rows in menus and lists use `bg-wuko-border/60`.

**Two focus styles, nothing else.**

- Buttons, links and toggles: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent`
- Text inputs and input-like triggers: `focus-visible:border-wuko-accent focus-visible:ring-2 focus-visible:ring-wuko-accent/30`

**One control height.** Inputs, selects and default buttons are `h-10`, so they line up in a row.

**Invalid state** uses `aria-invalid` and the `wuko-danger-fg` token: `aria-invalid:border-wuko-danger-fg`.

**Light mode** is `[data-theme="light"]`. If a component needs a light-only class, use the arbitrary variant `[[data-theme=light]_&]:`; the docs app's `light:` variant is not available to consumers.

## Accessibility (WCAG 2.2 AA)

- Use the native element or a Radix primitive before writing behaviour by hand.
- Every interactive element is reachable and operable by keyboard and shows a visible focus style.
- Every control has an accessible name. Icon-only buttons get an `aria-label`; decorative icons get `aria-hidden="true"`.
- Text meets 4.5:1 contrast and control boundaries 3:1, in both themes. Unchecked checkboxes and radios use `border-wuko-text-muted` for that reason.
- State is never shown by color alone.
- Nothing moves on its own. Animations are short and come from `tw-animate-css`.
- Each docs page has an Accessibility section that tells the consumer what they still have to do (name the group, add a label, provide a text alternative).

The docs site is checked with axe-core in both themes; a new page should add no violations.

## Releasing the package

1. Bump `version` in `packages/wuko/package.json` (patch for fixes, minor for new components, major for breaking changes).
2. Merge to `main`.
3. Publish a GitHub release whose tag matches the version, for example `v0.2.0`. The Release workflow builds and publishes to npm. No token is stored: npm trusts `release.yml` in this repository as a trusted publisher, set in the package settings on npmjs.com.

To publish by hand instead: `pnpm -F wuko-ui build`, then `npm publish` from `packages/wuko`.
