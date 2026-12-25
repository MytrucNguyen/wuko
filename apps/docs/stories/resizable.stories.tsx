import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizable";

const meta = {
  title: "Components/Resizable",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ResizablePanelGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup className="h-40 w-full max-w-md">
      <ResizablePanel defaultSize="40%" minSize="20%">
        <div className="flex h-full items-center justify-center text-sm text-wuko-text">
          Sidebar
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize sidebar" />
      <ResizablePanel minSize="30%">
        <div className="flex h-full items-center justify-center text-sm text-wuko-text">
          Content
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};
