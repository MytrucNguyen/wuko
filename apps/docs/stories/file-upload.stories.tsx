import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FileUploadExample } from "@/app/docs/components/file-upload/file-upload-example";
import { FileUpload } from "@/registry/default/ui/file-upload";

const meta = {
  title: "Components/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { value: [], onValueChange: () => {} },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <FileUploadExample />,
};
