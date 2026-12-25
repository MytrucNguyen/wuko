import { GuideTable } from "@/components/docs/guide-table";
import { H2 } from "@/components/docs/h2";
import { PageIntro, Prose, ProseList } from "@/components/docs/page-intro";
import { Pager } from "@/components/docs/pager";

export const metadata = {
  title: "Accessibility | Wuko",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageIntro eyebrow="Guides" title="Accessibility">
        Wuko aims for WCAG 2.2 level AA. The components handle keyboard, focus
        and roles. Names, labels and content are still yours, and this page
        says which is which.
      </PageIntro>

      <H2 id="split">What Wuko does and what you do</H2>
      <GuideTable
        caption="Responsibilities"
        head={["Area", "Wuko handles", "You handle"]}
        rows={[
          ["Keyboard", "Tab order, arrow keys, Escape, focus trap and return in overlays", "Keeping a logical order of elements on the page"],
          ["Focus", "A visible focus style on every control", "Not removing it with outline-none"],
          ["Roles and state", "Correct roles, expanded, checked, invalid and current", "Passing invalid or active when it applies"],
          ["Names", "Names for built-in buttons such as Close", "A label or aria-label for every input, group and icon-only button"],
          ["Color", "Contrast of the default tokens in both themes", "Contrast after you change tokens; never color alone for meaning"],
          ["Motion", "Animations stop when the user asks for reduced motion", "The same for any animation you add"],
          ["High contrast", "Selected, checked and focused states stay visible in forced colors", "Checking your own components in Windows High Contrast"],
          ["Content", "Nothing", "Alt text, headings in order, clear error messages"],
        ]}
      />

      <H2 id="checklist">Checklist</H2>
      <ProseList>
        <li>
          Every input has a visible label. Use the <code>label</code> prop on
          Input and Textarea, or Field for other controls.
        </li>
        <li>
          Every group has a name: RadioGroup, ToggleGroup, ButtonGroup,
          CheckboxCards, Carousel and each Slider thumb.
        </li>
        <li>
          Icon-only buttons have an <code>aria-label</code>, and decorative
          icons are hidden with <code>aria-hidden</code>.
        </li>
        <li>
          Errors are written in text next to the field, say how to fix the
          problem, and do not rely on a red border alone.
        </li>
        <li>
          Dialogs, sheets and alert dialogs always have a title. Hide it with{" "}
          <code>sr-only</code> if the design has none.
        </li>
        <li>
          Nothing essential lives only in a Toast, a Tooltip or a HoverCard.
          They disappear, or never appear on touch.
        </li>
        <li>
          Destructive actions go through AlertDialog, which cannot be confirmed
          by accident.
        </li>
        <li>
          A chart has a title that states its point, and the numbers are also
          available as text.
        </li>
        <li>Nothing moves by itself for more than five seconds without a way to pause it.</li>
        <li>
          Targets are at least 24 by 24 pixels, and the page works at 320
          pixels wide and at 200% zoom.
        </li>
      </ProseList>

      <H2 id="tested">How Wuko is tested</H2>
      <Prose>
        Every page of this site is run through axe-core against the WCAG 2.2 A
        and AA rules, in dark and light. A convention check also runs on every
        build and rejects components that use an unapproved focus style or a
        hard-coded color.
      </Prose>
      <ProseList>
        <li>
          Automated checks find roughly a third of accessibility problems.
          They cannot judge whether a label makes sense or an order is logical.
        </li>
        <li>
          While a Select, ContextMenu or NavigationMenu is open, axe reports
          hidden focusable content. That comes from how the underlying library
          isolates the open menu, and focus cannot reach that content.
        </li>
        <li>
          Before you ship, tab through each screen without a mouse and try it
          with a screen reader. That is the test that matters.
        </li>
      </ProseList>

      <Pager
        prev={{ title: "Spacing and layout", path: "/docs/guides/spacing" }}
        next={{ title: "Choosing a component", path: "/docs/guides/choosing" }}
      />
    </>
  );
}
