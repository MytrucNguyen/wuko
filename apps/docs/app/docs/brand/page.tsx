import Image from "next/image";

import { GuideTable } from "@/components/docs/guide-table";
import { H2 } from "@/components/docs/h2";
import { PageIntro, Prose, ProseList } from "@/components/docs/page-intro";
import { Pager } from "@/components/docs/pager";

export const metadata = {
  title: "Brand | Wuko",
};

const PALETTE = [
  { name: "Navy", token: "--wuko-bg", hex: "#0f172a", from: "The mascot outline" },
  { name: "Mint", token: "--wuko-accent", hex: "#5eead4", from: "The mascot fur" },
  { name: "Gold", token: "--wuko-gold", hex: "#d4a017", from: "The crown and glasses" },
];

export default function BrandPage() {
  return (
    <>
      <PageIntro eyebrow="Foundations" title="Brand">
        The short version of how Wuko looks and sounds: the mascot, three
        colors, two typefaces, and a way of writing.
      </PageIntro>

      <H2 id="mascot">Mascot and logo</H2>
      <div className="mb-4 flex flex-wrap items-center gap-6 rounded-lg border border-wuko-border bg-wuko-card/40 p-6">
        <Image
          src="/brand/wuko.png"
          alt="The Wuko mascot"
          width={96}
          height={96}
          className="rounded-lg"
        />
        <div className="flex items-center gap-2.5">
          <Image src="/brand/wuko.png" alt="" width={32} height={32} />
          <span className="text-[18px] font-extrabold tracking-tight text-wuko-heading">
            Wuko
          </span>
        </div>
      </div>
      <Prose>
        The logo is the mascot followed by the word Wuko in extra-bold Inter.
        The mascot can also stand alone, for example as an app icon.
      </Prose>
      <ProseList>
        <li>Keep clear space around the logo equal to half the mascot height.</li>
        <li>Do not show the mascot smaller than 24 pixels; its details disappear.</li>
        <li>Do not recolor, stretch, rotate or add effects to the mascot.</li>
        <li>
          Place it on the navy or the light background. Avoid busy images
          behind it.
        </li>
        <li>Write the name as Wuko: capital W, never all caps.</li>
      </ProseList>

      <H2 id="color">Color</H2>
      <Prose>
        The palette comes from the mascot. These three are the brand; the rest
        of the interface colors are role tokens, listed under Theming.
      </Prose>
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {PALETTE.map((color) => (
          <div
            key={color.name}
            className="overflow-hidden rounded-lg border border-wuko-border"
          >
            <div className="h-16" style={{ background: color.hex }} />
            <div className="space-y-0.5 bg-wuko-card p-3 text-[13px]">
              <div className="font-semibold text-wuko-heading">{color.name}</div>
              <div className="font-mono text-[12px] text-wuko-text">
                {color.hex}
              </div>
              <div className="text-wuko-text-muted">{color.from}</div>
            </div>
          </div>
        ))}
      </div>
      <ProseList>
        <li>
          Mint is the accent on dark surfaces. On light surfaces the accent
          becomes a deep teal (<code>#0f766e</code>) so text keeps its
          contrast.
        </li>
        <li>
          Gold stays the mascot gold on dark. On light it becomes a darker
          gold (<code>#a16207</code>), because the mascot gold does not have
          enough contrast for text on light backgrounds.
        </li>
      </ProseList>

      <H2 id="type">Typography</H2>
      <GuideTable
        caption="Typefaces"
        head={["Typeface", "Used for"]}
        rows={[
          ["Inter", "Interface text, body text and headings"],
          ["JetBrains Mono", "Code, commands and token names"],
        ]}
      />
      <div className="mb-4 space-y-3 rounded-lg border border-wuko-border bg-wuko-card/40 p-6">
        <div className="text-4xl font-extrabold tracking-tight text-wuko-heading">
          Page title
        </div>
        <div className="text-xl font-bold tracking-tight text-wuko-heading">
          Section heading
        </div>
        <div className="text-[15px] leading-relaxed text-wuko-text">
          Body text is set at 14 to 15 pixels with relaxed line height.
        </div>
        <div className="font-mono text-[13px] text-wuko-text">
          npm install wuko-ui
        </div>
      </div>

      <H2 id="voice">Voice</H2>
      <Prose>Wuko writes the way a good colleague explains something.</Prose>
      <GuideTable
        caption="Voice"
        head={["Principle", "Write", "Not"]}
        rows={[
          ["Plain", "Add a label to every input.", "Ensure all inputs leverage appropriate labelling."],
          ["Specific", "Use AlertDialog for destructive actions.", "Choose the right overlay for your use case."],
          ["Honest", "It does not upload anything; you send the files.", "Seamless file uploads out of the box."],
        ]}
      />
      <ProseList>
        <li>Say what a thing does first, then when to use it.</li>
        <li>Use sentence case for headings and buttons.</li>
        <li>Name the limit when there is one. People trust docs that admit them.</li>
      </ProseList>

      <Pager
        prev={{ title: "Quick Start", path: "/docs/quick-start" }}
        next={{ title: "Theming", path: "/docs/guides/theming" }}
      />
    </>
  );
}
