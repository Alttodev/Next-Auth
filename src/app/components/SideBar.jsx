import { Sidebar, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { Home, ShoppingCart, Search, MessageCircle, List } from "lucide-react"
import Link from "next/link"



const items = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Shop",
    url: "/dashboard/product",
    icon: ShoppingCart,
  },
  {
    title: "List",
    url: "#",
    icon: List,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Chat",
    url: "/dashboard/chat",
    icon: MessageCircle,
  },
]

export function AppSidebar() {
  return ( 
    <Sidebar className='mt-16'>
      <SidebarGroupContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Our Products</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarGroupContent>
    </Sidebar>
  )
}