import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ScrollArea } from "@/registry/default/ui/scroll-area";

const meta = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ScrollArea
      aria-label="Release notes"
      className="h-36 w-full max-w-xs rounded-lg border border-wuko-border"
    >
      <ul className="space-y-2 p-4 text-sm text-wuko-text">
        <li>0.9 added the app shell.</li>
        <li>0.8 added forms and overlays.</li>
        <li>0.7 fixed theme installation.</li>
        <li>0.6 added the data table.</li>
        <li>0.5 added tabs and tooltip.</li>
        <li>0.4 added modal and badge.</li>
        <li>0.3 added input and card.</li>
      </ul>
    </ScrollArea>
  ),
};
