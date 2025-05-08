"use client";

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef, useState } from 'react';
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm, SubmitHandler } from "react-hook-form";
import { Input } from '@/components/ui/input';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from "@/components/ui/select";
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, } from "@/components/ui/form";

const shippingMethods = [
   {
      id: 1,
      value: 1,
      title: "Inside Dhaka",
      deliveryTime: "2–5 business days",
      cost: 200,
   },
   {
      id: 2,
      value: 2,
      deliveryTime: "8–10 business days",
      cost: 300,
   },
   {
      id: 3,
      value: 3,
      title: "Store PickUp",
      deliveryTime: "2–5 business days",
      cost: 0,
   },
];

const paymentMethods = [
   {
      id: 1,
      value: 1,
      label: "Cash on delivery (advance payment 10%)",
   },
   {
      id: 2,
      value: 2,
      label: "Debit/Credit cards and mobile banking",
   },
];



type Inputs = {
   name: string;
   email: string;
   contactNumber: string;
   billingAddress: string;
   billingDistrict: string;
   billingCountry: string;
   billingPostalCode: string;
   billingPhone: string;
   shippingAddress: string;
   shippingDistrict: string;
   shippingCountry: string;
   shippingPostalCode: string;
   shippingPhone: string;
   shippingMethod: number;
   paymentMethod: number;
};

function CartCheckout({ }: Props) {
   const [itemIndex, setItemIndex] = useState(0);
   // const selectedShippingMethod = watch("shippingMethod");
   const form = useForm<Inputs>({
      defaultValues: {
         name: "",
         email: "",
         contactNumber: "",
         billingAddress: "",
         billingDistrict: "",
         billingCountry: "",
         billingPostalCode: "",
         billingPhone: "",
         shippingAddress: "",
         shippingDistrict: "",
         shippingCountry: "",
         shippingPostalCode: "",
         shippingPhone: "",
         shippingMethod: 1,
         paymentMethod: 1,
      }
   });

   const onSubmit: SubmitHandler<Inputs> = (data) => {
      console.log("Form Data:", data);
   };

   return (
      <div className='w-[85%] mx-auto my-24'>
         <div className='flex items-center justify-between'>
            <h1 className='text-2xl font-semibold mb-10'>Cart Checkout</h1>
            <Link href='/shop'>
               <Button variant="outline" className='cursor-pointer'>
                  <ArrowLeft /> Continue Shopping
               </Button>
            </Link>
         </div>

         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
               <div className='flex lg:flex-row flex-col gap-5'>

                  {/* Left Section */}
                  <div className='lg:w-[70%] p-5 flex flex-col gap-5 border'>

                     {/* Contact Info */}
                     <div>
                        <h1 className='font-semibold text-lg'>CONTACT INFORMATION</h1>
                        <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 mt-5'>

                           {/** Name Field */}
                           <FormField
                              control={form.control}
                              name="name"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Enter your name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           {/** Email Field */}
                           <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                       <Input type="email" placeholder="Enter your email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           {/** Contact Number Field */}
                           <FormField
                              control={form.control}
                              name="contactNumber"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Contact Number</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Enter your contact number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                        </div>
                     </div>

                     <hr />

                     {/* Billing Info */}
                     <div>
                        <h1 className='font-semibold text-lg'>BILLING INFORMATION</h1>
                        <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 mt-5'>

                           <FormField
                              control={form.control}
                              name="billingAddress"
                              render={({ field }) => (
                                 <FormItem className="col-span-3">
                                    <FormLabel>Address Line</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Enter your address" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="billingDistrict"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>District</FormLabel>
                                    <FormControl>
                                       <Input placeholder="District" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="billingCountry"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Country</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Country" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="billingPostalCode"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Postal Code</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Postal Code" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="billingPhone"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Billing Phone</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Billing Phone Number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                        </div>
                     </div>

                     <hr />

                     {/* Shipping Info */}
                     <div>
                        <h1 className='font-semibold text-lg'>SHIPPING INFORMATION</h1>
                        <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 mt-5'>

                           <FormField
                              control={form.control}
                              name="shippingAddress"
                              render={({ field }) => (
                                 <FormItem className="col-span-3">
                                    <FormLabel>Address Line</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Shipping Address" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="shippingDistrict"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>District</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Shipping District" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="shippingCountry"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Country</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Shipping Country" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="shippingPostalCode"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Postal Code</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Shipping Postal Code" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                           <FormField
                              control={form.control}
                              name="shippingPhone"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Shipping Phone</FormLabel>
                                    <FormControl>
                                       <Input placeholder="Shipping Phone Number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />

                        </div>
                     </div>

                     <hr />

                     {/* Shipping Method */}
                     <div>
                        <h1 className='font-semibold text-lg'>SHIPPING METHOD</h1>
                        <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 mt-5'>
                           {shippingMethods.map((item, idx) => (
                              <div
                                 key={item?.id}
                                 onClick={() => {
                                    setItemIndex(item.value)
                                    form.setValue('shippingMethod', item.value)
                                 }
                                 }
                                 
                                 className={`h-32 border rounded-md p-5 cursor-pointer ${itemIndex === item?.id ? 'border-red-600' : 'border-gray-300'}`}
                              >
                                 <h1 className='text-sm mb-3'>Method: {item.title}</h1>
                                 <h1 className='text-sm mb-3'>Delivery Time: {item.deliveryTime}</h1>
                                 <h1 className='text-sm mb-3'>Cost: {item.cost}</h1>
                              </div>
                           ))}
                        </div>

                     </div>

                     <hr />

                     {/* Payment Method */}
                     <div>
                        <h1 className="font-semibold text-lg">PAYMENT METHOD</h1>
                        <div className="grid lg:grid-cols-2 grid-cols-1 gap-5 mt-5">
                           <FormField
                              control={form.control}
                              name="paymentMethod"
                              render={({ field }) => (
                                 <FormItem className="space-y-3">
                                    <FormControl> 
                                       <RadioGroup
                                          onValueChange={field.onChange}
                                          defaultValue={`${field.value}`}
                                          className="flex flex-col space-y-2"
                                       >
                                          {paymentMethods.map((method) => (
                                             <FormItem key={method?.id} className="flex items-center space-x-3 space-y-0">
                                             <FormControl>
                                               <RadioGroupItem value={`${method.value}`} />
                                             </FormControl>
                                             <FormLabel className="font-normal">
                                               {method.label}
                                             </FormLabel>
                                           </FormItem>
                                            
                                          ))}
                                       </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />
                        </div>
                     </div>

                  </div>

                  {/* Right Section (Order Summary) */}
                  <div className='lg:w-[30%] flex flex-col p-5 gap-5 border shadow-md'>
                     <h1 className='font-semibold text-xl'>Order Summary</h1>

                     <div className='flex gap-5'>
                        <Image className='rounded-md' width={100} height={150} src='/product_image/bag.png' alt='bag' />
                        <div>
                           <h1>Bag</h1>
                           <h1>Color: Black</h1>
                           <h1>Price: BDT 1300</h1>
                        </div>
                     </div>

                     <hr />

                     <div className='flex flex-col gap-2'>
                        <div className='flex justify-between'><h1>SubTotal</h1><h1>3200 BDT</h1></div>
                        <div className='flex justify-between'><h1>Vat Included</h1><h1>2100 BDT</h1></div>
                        <div className='flex justify-between'><h1>Discounted Amount</h1><h1>2100 BDT</h1></div>
                     </div>

                     <hr />

                     <div className='flex flex-col gap-2 font-bold'>
                        <div className='flex justify-between'><h1>Total Amount</h1><h1>2100 BDT</h1></div>
                     </div>

                     <hr />

                     <div className="flex items-center space-x-2">
                        <Checkbox id="terms" />
                        <label htmlFor="terms" className="text-sm font-medium leading-none">
                           I agree to terms and policies
                        </label>
                     </div>

                     <Button type='submit' variant="default" className='w-full cursor-pointer'>
                        Confirm Order
                     </Button>

                  </div>

               </div>
            </form>
         </Form>
      </div>
   );
}

export default CartCheckout;
