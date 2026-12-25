import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@/registry/default/ui/data-list";

const meta = {
  title: "Components/DataList",
  component: DataList,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DataList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DataList className="w-full max-w-sm">
      <DataListItem>
        <DataListLabel>Status</DataListLabel>
        <DataListValue>Active</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Plan</DataListLabel>
        <DataListValue>Team, billed yearly</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>Renews</DataListLabel>
        <DataListValue>12 March 2027</DataListValue>
      </DataListItem>
    </DataList>
  ),
};
