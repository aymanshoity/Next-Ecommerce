import React from 'react'
import { Calendar, ChevronDown, Home, Inbox, Search, Settings } from "lucide-react"
import {
   Sidebar,
   SidebarContent,
   SidebarGroup,
   SidebarGroupContent,
   SidebarGroupLabel,
   SidebarHeader,
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
   SidebarMenuSub,
   SidebarMenuSubItem,

} from "@/components/ui/sidebar"

const items = [
   {
      title: "Home",
      url: "#",
      icon: Home,
   },
   {
      title: "Inbox",
      url: "#",
      icon: Inbox,
   },
   {
      title: "Calendar",
      url: "#",
      icon: Calendar,
   },
   {
      title: "Search",
      url: "#",
      icon: Search,
   },
   {
      title: "Settings",
      url: "#",
      icon: Settings,
   },
]
import {
   Collapsible,
   CollapsibleContent,
   CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from "@/components/ui/avatar"
import { Input } from '@/components/ui/input'
function MobileSidebar() {

   return (
      <Sidebar variant='sidebar' collapsible='offcanvas'>
         <SidebarHeader>
            <div className="">
               <p className='m-2'>Search Product</p>
               <Input className="  " type="text" placeholder="Search Product..." />
            </div>
         </SidebarHeader>
         <SidebarContent>
            
            <Collapsible defaultOpen className="group/collapsible">
               <SidebarGroup>
                  {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
                  <SidebarGroupLabel className='my-none text-md' asChild>
                     <CollapsibleTrigger >
                        Home
                        <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                     </CollapsibleTrigger>
                  </SidebarGroupLabel>
                  <CollapsibleContent>
                     <SidebarGroupContent>
                        <SidebarMenu>
                           {items.map((item) => (
                              <SidebarMenuItem key={item.title}>
                                 <SidebarMenuButton asChild>
                                    <a href={item.url}>
                                       <item.icon />
                                       <span>{item.title}</span>
                                    </a>
                                 </SidebarMenuButton>
                              </SidebarMenuItem>
                           ))}
                        </SidebarMenu>
                     </SidebarGroupContent>
                  </CollapsibleContent>
               </SidebarGroup>
            </Collapsible>
            <Collapsible defaultOpen className="group/collapsible">
               <SidebarGroup>
                  {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
                  <SidebarGroupLabel className='my-none text-md' asChild>
                     <CollapsibleTrigger >
                        Shop
                        <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                     </CollapsibleTrigger>
                  </SidebarGroupLabel>
                  <CollapsibleContent>
                     <SidebarGroupContent>
                        <SidebarMenu>
                           {items.map((item) => (
                              <SidebarMenuItem key={item.title}>
                                 <SidebarMenuButton asChild>
                                    <a href={item.url}>
                                       <item.icon />
                                       <span>{item.title}</span>
                                    </a>
                                 </SidebarMenuButton>
                              </SidebarMenuItem>
                           ))}
                        </SidebarMenu>
                     </SidebarGroupContent>
                  </CollapsibleContent>
               </SidebarGroup>
            </Collapsible>
            <Collapsible defaultOpen className="group/collapsible">
               <SidebarGroup>
                  {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
                  <SidebarGroupLabel className='text-md' asChild>
                     <CollapsibleTrigger>
                        My Account
                        <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                     </CollapsibleTrigger>
                  </SidebarGroupLabel>
                  <CollapsibleContent>
                     <SidebarGroupContent>
                        <SidebarMenu>
                           {items.map((item) => (
                              <SidebarMenuItem key={item.title}>
                                 <SidebarMenuButton asChild>
                                    <a href={item.url}>
                                       <item.icon />
                                       <span>{item.title}</span>
                                    </a>
                                 </SidebarMenuButton>
                              </SidebarMenuItem>
                           ))}
                        </SidebarMenu>
                     </SidebarGroupContent>
                  </CollapsibleContent>
               </SidebarGroup>
            </Collapsible>
            <Collapsible defaultOpen className="group/collapsible">
               <SidebarGroup>
                  {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
                  <SidebarGroupLabel className='text-md' asChild>
                     <CollapsibleTrigger>
                        Help
                        <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                     </CollapsibleTrigger>
                  </SidebarGroupLabel>
                  <CollapsibleContent>
                     <SidebarGroupContent>
                        <SidebarMenu>
                           {items.map((item) => (
                              <SidebarMenuItem key={item.title}>
                                 <SidebarMenuButton asChild>
                                    <a href={item.url}>
                                       <item.icon />
                                       <span>{item.title}</span>
                                    </a>
                                 </SidebarMenuButton>
                              </SidebarMenuItem>
                           ))}
                        </SidebarMenu>
                     </SidebarGroupContent>
                  </CollapsibleContent>
               </SidebarGroup>
            </Collapsible>

         </SidebarContent>

      </Sidebar>
   )
}

export default MobileSidebar