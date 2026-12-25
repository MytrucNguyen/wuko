import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ToastExample } from "@/app/docs/components/toast/toast-example";
import { Toaster } from "@/registry/default/ui/toast";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ToastExample />,
};
