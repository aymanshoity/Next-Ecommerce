import { signOutAction } from "@/features/auth/actions/actions";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from "@/components/ui/avatar"
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuGroup,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuPortal,
   DropdownMenuSeparator,
   DropdownMenuShortcut,
   DropdownMenuSub,
   DropdownMenuSubContent,
   DropdownMenuSubTrigger,
   DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

async function AuthBar() {
   const supabase = await createClient();

   const {
      data: { user },
   } = await supabase.auth.getUser();

   const auth = () => {
      return user ? (
         <div className="flex items-center gap-4">
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <Avatar>
                     <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                     <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
               </DropdownMenuTrigger>
               <DropdownMenuContent className="w-20">

                  <DropdownMenuGroup>
                     <DropdownMenuItem>
                        <Button variant={"ghost"}>
                           Profile
                        </Button>
                     </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                     <form action={signOutAction}>
                        <Button type="submit" variant={"ghost"}>
                           Sign out
                        </Button>
                     </form>
                  </DropdownMenuItem>
               </DropdownMenuContent>
            </DropdownMenu>

            {/* Hey, {user.email}! */}

         </div>
      ) : (
         <div className="flex gap-4">
            <Button asChild size="sm" variant={"ghost"}>
               <Link href="/sign-in">Sign in</Link>
            </Button>
            {/* <Button asChild size="sm" variant={"default"}>
               <Link href="/sign-up">Sign up</Link>
            </Button> */}
         </div>
      );
   }
   return (
      <div className="flex flex-row justify-end lg:flex-1 gap-4 ">
         {auth()}
      </div>
   )
}

export default AuthBar