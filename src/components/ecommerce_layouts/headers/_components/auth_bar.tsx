"use client"
import { signOutAction } from "@/features/auth/actions/actions";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, UserRound } from "lucide-react";
import userList from '../../../../../user.json'
import { Cart, CartKey } from "@/utils/components/component-list";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { login, logout } from "@/redux/features/user/userSlice";
import { set } from "react-hook-form";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchShopPageLayout } from "@/actions/websiteActions/landingpageActions";

function AuthBar() {
   const supabase = createClient();
   const dispatch = useDispatch()
   const [user, setUser] = useState<User | null>(null)
   const [loading, setLoading] = useState<boolean>(true)
   const wishBucket = useSelector((state: RootState) => state.wishList.wishBucket)
   const [mounted, setMounted] = useState(false)
   const path = useParams()
    useEffect(() => {
      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
         // console.log("Event:", _event); // 'SIGNED_OUT'
         // console.log("Session:", session);
         const newUser = session?.user ?? null;
         setUser(newUser);
         if (newUser) {
            // console.log(newUser)
            dispatch(login(newUser.email ?? ""));
            setMounted(!mounted);
         } else {
            dispatch(logout());
            setMounted(!mounted);
         }
      });
      return () => listener.subscription.unsubscribe();
   }, [path]);
    useEffect(() => {
      // This gives you all cookies as a single string
      const rawCookie = document.cookie;
      //  console.log('All cookies:', rawCookie); // e.g. "sb-access-token=abc123; theme=dark"

      // Optional: extract specific cookie
      const getCookie = (name: string) => {
         const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
         return match ? match[2] : null;
      };

      const token = getCookie('sb-bujmlhvufkcsrmxhdhed-auth-token'); // or whatever your cookie is
      //  console.log('Token:', token);
   }, [user]);
   // fetch cart layouy 
   const { data: shop_layout,isLoading ,error } = useQuery({
      queryKey: ['shop_layout',],
      queryFn: fetchShopPageLayout,
    });
console.log(shop_layout)
  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product</p>;
   const cart_layout=String(shop_layout?.cart_layout).toLocaleLowerCase().replace(" ","_")
     const CartComponent =  cart_layout && Cart[cart_layout as CartKey]
       ? Cart[cart_layout as CartKey]
       : () => <div>⚠ Missing Header ({cart_layout})</div>;
   

   const lookUser = async () => {
      // const { data: { user }, } = await supabase.auth.getUser();
      // setUser(user)
      // dispatch(login(user?.email))
      // setMounted(!mounted)

   }
  

  
   // lookUser()
   const handleLogout = () => {
      dispatch(logout())
   }
   // if (!mounted) return null;
   const auth = () => {
      return user ? (
         <div className="flex items-center gap-3">
            <Link className="hidden lg:flex" href="/customer_dashboard/profile"><UserRound className="size-6  cursor-pointer rounded-full" />
            </Link>


            <Link href="/wishlist">
               <Button variant={'ghost'} className="relative w-fit cursor-pointer rounded-full mr-0">
                  <Heart className="size-5 " />
                  <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{wishBucket.length}</span>
               </Button ></Link>
            <CartComponent />


         </div>
      ) : (
         <div className="flex  items-center gap-3 ">

            <div className="hidden lg:flex items-center gap-3">
               <Link href="/sign-in">Sign in</Link>
               <Separator orientation="vertical" />
               <Link href="/sign-up">Sign up</Link>
            </div>
            <Link href="/wishlist">
               <Button variant={'ghost'} className="relative w-fit cursor-pointer rounded-full mr-0">
                  <Heart className="size-5 " />
                  <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full  text-center text-[12px] font-bold ">{wishBucket.length}</span>
               </Button ></Link>
            <CartComponent />

         </div>
      );
   }
   return (
      <div className="flex flex-row   justify-end  gap-4 ">
         {auth()}
      </div>
   )
}

export default AuthBar