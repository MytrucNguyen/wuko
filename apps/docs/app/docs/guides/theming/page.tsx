import { CodeBlock } from "@/components/docs/code-block";
import { GuideTable } from "@/components/docs/guide-table";
import { H2 } from "@/components/docs/h2";
import { PageIntro, Prose, ProseList } from "@/components/docs/page-intro";
import { Pager } from "@/components/docs/pager";
import { getRegistryItem } from "@/lib/registry/items";

export const metadata = {
  title: "Theming | Wuko",
};

const USED_FOR: Record<string, string> = {
  "--wuko-bg": "Page background",
  "--wuko-card": "Cards, inputs, menus and other surfaces",
  "--wuko-border": "Dividers and decorative borders",
  "--wuko-heading": "High-contrast text: headings, values",
  "--wuko-text": "Body text",
  "--wuko-text-muted": "Supporting text, and borders of unchecked controls",
  "--wuko-accent": "Links, focus, primary buttons, selected state",
  "--wuko-accent-hover": "Accent on hover",
  "--wuko-accent-active": "Accent when pressed",
  "--wuko-danger": "Destructive button background",
  "--wuko-danger-hover": "Destructive button on hover",
  "--wuko-danger-fg": "Error text and invalid borders",
  "--wuko-success-fg": "Success text and indicators",
  "--wuko-warning-fg": "Warning text and indicators",
  "--wuko-gold": "Brand accent; darker on light so it passes as text",
  "--wuko-on-accent": "Text and icons on an accent fill, such as the primary button",
  "--wuko-on-danger": "Text on a destructive fill",
  "--wuko-overlay": "The dimmed backdrop behind dialogs, sheets and the command palette",
};

const OVERRIDE_SAMPLE = `/* Re-brand the whole app */
:root {
  --wuko-accent: #a855f7;
  --wuko-accent-hover: #9333ea;
  --wuko-accent-active: #7e22ce;
  --wuko-on-accent: #ffffff; /* text on the new accent */
}

/* Or one section */
.marketing {
  --wuko-bg: #050a14;
}`;

const TOGGLE_SAMPLE = `<head>
  <script>
    (function () {
      try {
        var t = localStorage.getItem("wuko-theme");
        document.documentElement.dataset.theme = t === "light" ? "light" : "dark";
      } catch (e) {
        document.documentElement.dataset.theme = "dark";
      }
    })();
  </script>
</head>`;

function Swatch({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12px]">
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded border border-wuko-text-muted"
        style={{ background: value }}
      />
      {value}
    </span>
  );
}

export default function ThemingPage() {
  // Read the values from the theme registry item, so this table cannot
  // drift from what consumers actually install.
  const css = getRegistryItem("theme")?.css as
    | Record<string, Record<string, string>>
    | undefined;
  const dark = css?.[":root"] ?? {};
  const light = css?.['[data-theme="light"]'] ?? {};
  const rows = Object.keys(dark)
    .filter((token) => token.startsWith("--wuko-"))
    .map((token) => [
      <code key="t">{token}</code>,
      <Swatch key="d" value={dark[token]} />,
      <Swatch key="l" value={light[token] ?? dark[token]} />,
      USED_FOR[token] ?? "",
    ]);

  return (
    <>
      <PageIntro eyebrow="Guides" title="Theming">
        Every Wuko component is colored by a small set of CSS variables.
        Change a variable and every component follows, with no rebuild and no
        theme provider.
      </PageIntro>

      <H2 id="tokens">Role tokens</H2>
      <Prose>
        Tokens are named for the job they do, not the color they happen to be.
        Each is also a Tailwind utility: <code>--wuko-card</code> becomes{" "}
        <code>bg-wuko-card</code>, <code>text-wuko-card</code> and so on.
      </Prose>
      <GuideTable
        caption="Role tokens"
        head={["Token", "Dark", "Light", "Used for"]}
        rows={rows}
      />

      <H2 id="overriding">Changing the theme</H2>
      <Prose>
        Override tokens at any scope. They cascade, so a section or a single
        component can carry its own values.
      </Prose>
      <CodeBlock filename="app/globals.css" lang="css" code={OVERRIDE_SAMPLE} />
      <ProseList>
        <li>
          When you change the accent, change its hover and active tokens too.
        </li>
        <li>
          Check contrast after any change: 4.5:1 for text against its
          background, 3:1 for control borders and focus rings.
        </li>
        <li>
          Primary buttons put <code>--wuko-bg</code> text on{" "}
          <code>--wuko-accent</code>. A mid-tone accent can fail contrast in
          both themes.
        </li>
      </ProseList>

      <H2 id="modes">Light and dark</H2>
      <Prose>
        Dark is the default. Light mode is switched on by{" "}
        <code>{'data-theme="light"'}</code> on the <code>html</code> element.
        To avoid a flash of the wrong theme, set the attribute in a small
        inline script before the page paints.
      </Prose>
      <CodeBlock filename="app/layout.tsx" lang="html" code={TOGGLE_SAMPLE} />
      <Prose>
        If a component of your own needs a light-only style, use the arbitrary
        variant <code>{"[[data-theme=light]_&]:"}</code>.
      </Prose>

      <H2 id="not-themeable">What is not a token yet</H2>
      <ProseList>
        <li>Spacing, radius and type sizes use Tailwind defaults.</li>
        <li>
          The scrim behind dialogs and sheets is the same translucent navy in
          both themes.
        </li>
        <li>The Avatar away dot stays amber in both themes.</li>
      </ProseList>

      <Pager
        prev={{ title: "Brand", path: "/docs/brand" }}
        next={{ title: "Spacing and layout", path: "/docs/guides/spacing" }}
      />
    </>
  );
}
