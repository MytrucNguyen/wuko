"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { twMerge } from "tailwind-merge";

// twMerge lets a className passed by the consumer win over a conflicting
// default (p-2 beats the built-in p-5) instead of depending on CSS order.
function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

type EmblaApi = ReturnType<typeof useEmblaCarousel>[1];

interface CarouselContextValue {
  viewportRef: ReturnType<typeof useEmblaCarousel>[0];
  api: EmblaApi;
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel(part: string): CarouselContextValue {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error(`<${part}> must be rendered inside <Carousel>.`);
  return ctx;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Embla options, e.g. { loop: true, align: "start" }. */
  options?: Parameters<typeof useEmblaCarousel>[0];
  /** Receives the Embla API once ready, for custom controls or autoplay. */
  setApi?: (api: NonNullable<EmblaApi>) => void;
}

// A swipeable row of slides built on Embla. It does not auto-advance:
// moving content that the user did not start is an accessibility problem
// unless you also give them a pause control. Name it with aria-label.
export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ options, setApi, className, children, ...props }, ref) => {
    // With reduced motion on, slides change at once instead of gliding.
    const [viewportRef, api] = useEmblaCarousel({
      ...options,
      breakpoints: {
        "(prefers-reduced-motion: reduce)": { duration: 0 },
        ...options?.breakpoints,
      },
    });
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    React.useEffect(() => {
      if (!api) return;
      const update = () => {
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
      };
      update();
      setApi?.(api);
      api.on("select", update);
      api.on("reInit", update);
      return () => {
        api.off("select", update);
        api.off("reInit", update);
      };
    }, [api, setApi]);

    return (
      <CarouselContext.Provider
        value={{ viewportRef, api, canScrollPrev, canScrollNext }}
      >
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          onKeyDownCapture={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              api?.scrollPrev();
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              api?.scrollNext();
            }
          }}
          className={cn("relative", className)}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

export const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { viewportRef } = useCarousel("CarouselContent");
  return (
    <div ref={viewportRef} className="overflow-hidden">
      <div ref={ref} className={cn("-ml-4 flex", className)} {...props} />
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="group"
    aria-roledescription="slide"
    className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)}
    {...props}
  />
));
CarouselItem.displayName = "CarouselItem";

const arrowButton =
  "absolute top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-wuko-border bg-wuko-card text-wuko-heading shadow transition-colors hover:bg-wuko-border/60 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent";

export const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, "aria-label": ariaLabel = "Previous slide", ...props }, ref) => {
  const { api, canScrollPrev } = useCarousel("CarouselPrevious");
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      disabled={!canScrollPrev}
      onClick={() => api?.scrollPrev()}
      className={cn(arrowButton, "left-2", className)}
      {...props}
    >
      <ChevronLeft aria-hidden="true" className="size-4" />
    </button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, "aria-label": ariaLabel = "Next slide", ...props }, ref) => {
  const { api, canScrollNext } = useCarousel("CarouselNext");
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      disabled={!canScrollNext}
      onClick={() => api?.scrollNext()}
      className={cn(arrowButton, "right-2", className)}
      {...props}
    >
      <ChevronRight aria-hidden="true" className="size-4" />
    </button>
  );
});
CarouselNext.displayName = "CarouselNext";
