"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Building2,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react"


import { NavMain } from "@/components/admin_layouts/nav-main"
import { NavProjects } from "@/components/admin_layouts/nav-projects"
import { NavUser } from "@/components/admin_layouts/nav-user"
import { TeamSwitcher } from "@/components/admin_layouts/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "The ICT Hub",
      logo: Building2,
      plan: "Enterprise",
    },
    // {
    //   name: "Acme Corp.",
    //   logo: AudioWaveform,
    //   plan: "Startup",
    // },
    // {
    //   name: "Evil Corp.",
    //   logo: Command,
    //   plan: "Free",
    // },
  ],
  navMain: [
    {
      title: "Product",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Attribute",
          url: "/admin/product/attribute",
        },
        {
          title: "Category",
          url: "/admin/product/category",
        },
        {
          title: "Tag",
          url: "/admin/product/tag",
        },
        {
          title: "Brand",
          url: "/admin/product/brand",
        },
        {
          title: "Items",
          url: "/admin/product/item",
        },
      ],
    },
    {
      title: "Stock",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Current stock",
          url: "#",
        },
        {
          title: "Transfer stock",
          url: "#",
        },
        {
          title: "Transfer history",
          url: "#",
        },
      ],
    },
    {
      title: "Order",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "POS",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }) {


  // console.log(props.user)
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={props.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
