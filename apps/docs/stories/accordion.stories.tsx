import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { type: "single" },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="install">
        <AccordionTrigger>How do I install Wuko?</AccordionTrigger>
        <AccordionContent>
          Through the shadcn CLI. Components land in your codebase as source.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the colors?</AccordionTrigger>
        <AccordionContent>
          Yes. Override the role tokens and every component follows.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="license">
        <AccordionTrigger>What is the license?</AccordionTrigger>
        <AccordionContent>MIT.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
