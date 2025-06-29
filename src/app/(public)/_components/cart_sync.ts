// components/CartSync.tsx
"use client"; // ← Important for App Router

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { calculation, replaceCart } from "@/redux/features/cart/cartSlice";

function CartSync() {
  const dispatch = useDispatch();
  const cart = useSelector((state: any) => state.cart.cart);

    useEffect(() => {
    dispatch(calculation());
  }, [cart]);

  return null;
  // useEffect(() => {
  //   if (typeof window === "undefined") return;

  //   localStorage.setItem("persist:Saas-Ecommerce", JSON.stringify(cart));
  // }, [cart]);

  // useEffect(() => {
  //   if (typeof window === "undefined") return;

  //   const handler = (event: StorageEvent) => {
  //     if (event.key === "persist:Saas-Ecommerce") {
  //       try {
  //         const newCart = JSON.parse(event.newValue || "[]");
  //         dispatch(replaceCart(newCart));
  //         dispatch(calculation());
  //       } catch (err) {
  //         console.error("Cart parse error:", err);
  //       }
  //     }
  //   };
  //   window.addEventListener("storage", handler);
  //   return () => window.removeEventListener("storage", handler);
  // }, [dispatch]);

  // return null;
}

export default CartSync;
