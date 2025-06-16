"use client"
import { signOutAction } from "@/features/auth/actions/actions";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuGroup,
   DropdownMenuItem,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Heart, ShoppingCart, UserRound } from "lucide-react";
import userList from '../../../../../user.json'
import { Cart, CartKey } from "@/utils/components/component-list";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

function AuthBar() {
   const email = 'john.doe@gmail.com'
   const layout = userList[email]
   const CartComponent = Cart[layout.cart as CartKey];
   const supabase = createClient();
   const [user, setUser] = useState<User | null>(null)
   const [loading, setLoading] = useState<boolean>(true)
   const wishBucket=useSelector((state:RootState) =>state.wishList.wishBucket)
   // console.log(wishBucket?.length)
   useEffect(() => {
      const lookUser = async () => {
         const {data: { user },} = await supabase.auth.getUser();
         setUser(user)
         // setLoading(!loading)
      }
      lookUser()
   }, [loading])
   const auth = () => {
      return user ? (
         <div className=" border">
            <DropdownMenu>
               <DropdownMenuTrigger asChild>
                  <Button className="cursor-pointer rounded-full" variant={'ghost'}><UserRound className="size-5" /></Button>

               </DropdownMenuTrigger>
               <DropdownMenuContent className="w-20">

                  <DropdownMenuGroup>
                     <DropdownMenuItem>
                        <Button variant={"ghost"}>
                           <Link href="/customer_dashboard/profile">Profile</Link>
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
            <Link href="/wishlist">
               <Button variant={'ghost'} className="relative w-fit cursor-pointer rounded-full mr-0">
                  <Heart className="size-5 " />
                  <span className="absolute -right-3 -top-2 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{wishBucket.length}</span>
               </Button ></Link>
            <CartComponent />


         </div>
      ) : (
         <div className="flex   gap-3">

            <div className="hidden lg:flex items-center gap-4">
               <Link href="/sign-in">Sign in</Link>
               <Separator orientation="vertical" />
               <Link href="/sign-up">Sign up</Link>
            </div>
            <Link href="/wishlist">
               <Button variant={'ghost'} className="relative w-fit cursor-pointer rounded-full">
                  <Heart className="size-5 " />
                  <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{wishBucket?.length}</span>
               </Button ></Link>
            <CartComponent />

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