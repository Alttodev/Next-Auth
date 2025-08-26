import { AppSidebar } from "@/app/components/SideBar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";


export default function Layout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar/>
      <main className="px-4"> 
        <SidebarTrigger/>
        {children}
      </main>
    </SidebarProvider>
  );
}
