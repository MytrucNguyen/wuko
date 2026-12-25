import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Home, Settings, Users } from "lucide-react";

import {
  Sidebar,
  SidebarLink,
  SidebarSection,
} from "@/registry/default/ui/sidebar";

const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Sidebar className="h-64 rounded-lg border">
      <SidebarSection title="Workspace">
        <SidebarLink href="#" icon={<Home />} active>
          Overview
        </SidebarLink>
        <SidebarLink href="#" icon={<Users />}>
          Members
        </SidebarLink>
      </SidebarSection>
      <SidebarSection title="Account">
        <SidebarLink href="#" icon={<Settings />}>
          Settings
        </SidebarLink>
      </SidebarSection>
    </Sidebar>
  ),
};
