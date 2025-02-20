import { signOutAction } from "@/features/auth/actions/actions";
import Link from "next/link";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { createClient } from "@/utils/supabase/server";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
  } from "@/components/ui/navigation-menu"

export default async function Header1() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  
  const auth = () =>{
    return user ? (
        <div className="flex items-center gap-4">
          Hey, {user.email}!
          <form action={signOutAction}>
            <Button type="submit" variant={"outline"}>
              Sign out
            </Button>
          </form>
        </div>
      ) : (
        <div className="flex gap-4">
          <Button asChild size="sm" variant={"outline"}>
            <Link href="/sign-in">Sign in</Link>
          </Button>
          <Button asChild size="sm" variant={"default"}>
            <Link href="/sign-up">Sign up</Link>
          </Button>
        </div>
      );
  }
return <header className="bg-white">
    <nav className="mx-auto flex  items-center justify-between p-6 lg:px-8 border" aria-label="Global">
    <div className="flex lg:flex-1"><Link href='/'>Logo</Link></div>
    <div className="flex lg:flex-1 lg:gap-x-12">
    <NavigationMenu>
        <NavigationMenuList>
        <NavigationMenuItem>
            <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
            <NavigationMenuContent>
            <NavigationMenuLink>Link</NavigationMenuLink>
            </NavigationMenuContent>
        </NavigationMenuItem>
        </NavigationMenuList>
    </NavigationMenu>
    </div>
    <div className="hidden lg:flex lg:gap-x-12">{auth()}</div>
    
    
    </nav>
</header> 
}
