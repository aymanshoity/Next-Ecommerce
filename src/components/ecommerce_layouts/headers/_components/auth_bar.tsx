import { signOutAction } from "@/features/auth/actions/actions";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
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
import { Heart, ShoppingCart, UserRound } from "lucide-react";

async function AuthBar() {
   const supabase = await createClient();

   const {
      data: { user },
   } = await supabase.auth.getUser();

   const auth = () => {
      return user ? (
         <div className="flex items-center ">
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <Button className="cursor-pointer rounded-full" variant={'ghost'}><UserRound className="size-5"/></Button>
                  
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
            <Button  variant={'ghost'}  className="relative w-fit cursor-pointer rounded-full">
               <Heart className="size-5 "/>
               <span className="absolute -right-3 -top-2 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">3</span>
            </Button >
            <Button   variant={'ghost'} className="relative w-fit cursor-pointer rounded-full">
               <ShoppingCart className="size-5"/>
               <span className="absolute -right-3 -top-2 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">7</span>
            </Button>
           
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