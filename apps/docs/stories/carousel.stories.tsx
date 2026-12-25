import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/default/ui/carousel";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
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
  ),
};
