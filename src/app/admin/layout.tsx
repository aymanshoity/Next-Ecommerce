import { AppSidebar } from "@/components/admin_layouts/app-sidebar.tsx"
import { createClient } from "@/utils/supabase/server";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"


async function getUserData() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}



export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserData();

  // console.log(user)
  
  // if (!user) {
  //     return redirect("/sign-in");
  // }
  
 
  return (
    <SidebarProvider>
      <AppSidebar user={user}/>
      <SidebarInset>
          {children}
          <Toaster position="top-center" richColors />
      </SidebarInset>
    </SidebarProvider>
  );
}
