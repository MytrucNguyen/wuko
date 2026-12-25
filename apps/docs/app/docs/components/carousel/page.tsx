import { CodeBlock } from "@/components/docs/code-block";
import { H2 } from "@/components/docs/h2";
import { InstallationTabs } from "@/components/docs/installation-tabs";
import { Pager } from "@/components/docs/pager";
import { PropsTable } from "@/components/docs/props-table";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/default/ui/carousel";

export const metadata = {
  title: "Carousel | Wuko",
};

const USAGE_SAMPLE = `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function Example() {
  return (
    <Carousel aria-label="Featured" className="w-full max-w-xs">
      <CarouselContent>
        <CarouselItem>
          <div className="flex h-32 items-center justify-center rounded-lg border border-wuko-border bg-wuko-card text-2xl font-semibold text-wuko-heading">
            1
          </div>
        </CarouselItem>
        <CarouselItem>
          <div className="flex h-32 items-center justify-center rounded-lg border border-wuko-border bg-wuko-card text-2xl font-semibold text-wuko-heading">
            2
          </div>
        </CarouselItem>
        <CarouselItem>
          <div className="flex h-32 items-center justify-center rounded-lg border border-wuko-border bg-wuko-card text-2xl font-semibold text-wuko-heading">
            3
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}`;

const PROPS_ROWS = [
  {
    name: "options",
    type: "EmblaOptionsType",
    default: "—",
    description: (
      <>
        Embla options, for example <code>{"{ loop: true }"}</code>.
      </>
    ),
  },
  {
    name: "setApi",
    type: "(api) => void",
    default: "—",
    description: (
      <>
        Receives the Embla API for custom controls.
      </>
    ),
  },
  {
    name: "CarouselItem className",
    type: "string",
    default: "—",
    description: (
      <>
        Set <code>basis-1/2</code> or <code>basis-1/3</code> to show several
        slides at once.
      </>
    ),
  },
];

function ExampleSurface({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-center rounded-lg border border-wuko-border bg-wuko-card/40 p-12">
      {children}
    </div>
  );
}

export default function CarouselPage() {
  return (
    <>
      <header className="mb-8">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
          Components
        </div>
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
          Carousel
        </h1>
        <p className="text-[15px] leading-relaxed text-wuko-text">
          A swipeable row of slides with previous and next buttons. Built on
          Embla.
        </p>
      </header>

      <H2 id="installation">Installation</H2>
      <InstallationTabs name="carousel" />

      <H2 id="usage">Usage</H2>
      <ExampleSurface>
        <Carousel aria-label="Featured" className="w-full max-w-xs">
          <CarouselContent>
            <CarouselItem>
              <div className="flex h-32 items-center justify-center rounded-lg border border-wuko-border bg-wuko-card text-2xl font-semibold text-wuko-heading">
                1
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="flex h-32 items-center justify-center rounded-lg border border-wuko-border bg-wuko-card text-2xl font-semibold text-wuko-heading">
                2
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="flex h-32 items-center justify-center rounded-lg border border-wuko-border bg-wuko-card text-2xl font-semibold text-wuko-heading">
                3
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </ExampleSurface>
      <CodeBlock
        filename="components/example.tsx"
        lang="tsx"
        code={USAGE_SAMPLE}
      />

      <H2 id="props">Props</H2>
      <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
        All parts forward native attributes.
      </p>
      <PropsTable rows={PROPS_ROWS} />

      <H2 id="accessibility">Accessibility</H2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
        <li>
          The region is announced as a carousel and each item as a slide. Name
          it with <code>aria-label</code>.
        </li>
        <li>
          It does not auto-advance. If you add autoplay through{" "}
          <code>setApi</code>, also add a pause control.
        </li>
        <li>
          Left and right arrow keys move between slides when focus is inside.
        </li>
      </ul>

      <Pager
        prev={{ title: "Card", path: "/docs/components/card" }}
        next={{ title: "Chart", path: "/docs/components/chart" }}
      />
    </>
  );
}
