"use client";

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm, SubmitHandler, set } from "react-hook-form";
import { Input } from '@/components/ui/input';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from "@/components/ui/select";
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, } from "@/components/ui/form";
import { getAllCountries, getSpecificCountryStates, getSpecificStateCities, } from '@/actions/productActions/locationAction';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { BillingData, billingSchema } from './_components/billingSchema';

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
type Country = {
   capital: string; // or `Capital` if you defined it separately
   currency: string;
   emoji: string;
   id: number;
   iso2: string;
   iso3: string;
   name: string;
   native: string;
   phonecode: string;
};
type State = {

   id: number;
   iso2: string;
   name: string;
};
type City = {

   id: number;
   name: string;
};


type Inputs = {
   coupon: string;
   name: string;
   email: string;
   contactNumber: number;
   billingAddress: string;
   billingCountry: string;
   billingPostalCode: string;
   billingPhone: number;
   shippingAddress: string;
   shippingCountry: string;
   shippingPostalCode: string;
   shippingPhone: number;
   shippingMethod: number;
   paymentMethod: number;
   terms: boolean;
};

function CartCheckout() {
   const [itemIndex, setItemIndex] = useState(0);
   const [selectedState, setSelectedState] = useState('');
   const [selectedCity, setSelectedCity] = useState('');
   const router = useRouter()
   const cart = useSelector((state: RootState) => state.cart.cart)
   const calculationResult = useSelector((state: RootState) => state.cart.calculationResult);
   const couponCode = "DISCOUNT10"
   const couponCodeInput = useRef(' ')
   console.log(selectedState);
   console.log(selectedCity);
   const form = useForm<BillingData>({
      resolver: zodResolver(billingSchema),
      defaultValues: {
         coupon: '',
         name: "",
         email: "",
         contactNumber: '',
         billingAddress: "",
         billingCountry: "",
         billingPostalCode: "",
         billingPhone: '',
         shippingAddress: "",
         shippingCountry: "",
         shippingPostalCode: "",
         shippingPhone: '',
         shippingMethod: 1,
         paymentMethod: 1,
         terms: false,
      }
   });
   const selectedShipping = form.watch("shippingMethod");
   const { data: allCountries, isLoading: countryLoading } = useQuery({
      queryKey: ['getAllCountries'],
      queryFn: getAllCountries,
   });

console.log(form.formState.errors);

   const onSubmit = (data: BillingData) => {
      
      console.log("Form Data:", data);
      router.push('/invoice/1')

   };

   return (
      <div className='container my-24'>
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
                  <div className='lg:w-[70%] h-fit p-5 flex flex-col gap-5 border rounded-md'>
                     {/* Coupon */}
                     {/* <div>
                        <h1 className='font-semibold my-5 text-lg'>COUPON</h1>

                        <FormField
                           control={form.control}
                           name="coupon"
                           render={({ field }) => (
                              <FormItem>
                                 <FormLabel lang=''>Coupon Code</FormLabel>
                                 <FormControl>
                                    <div className='flex gap-5 mt-5'>
                                       <Input placeholder="Enter your coupon code" {...field} />
                                       <Button variant={"default"} className='cursor-pointer'>Apply</Button>

                                    </div>

                                 </FormControl>
                                 <FormMessage />
                              </FormItem>
                           )}
                        />

                     </div> */}

                     {/* <hr /> */}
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
                                       <Input placeholder="Enter your name" {...field}

                                       />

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
                                       <Input type="email" placeholder="Enter your email" {...field}
                                       />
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
                              name="billingCountry"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Country *</FormLabel>
                                    <Select
                                       onValueChange={(value) => {
                                          const selected = JSON.parse(value);
                                          console.log("Selected Country Name:", selected.name);
                                          console.log("Selected Country ISO2:", selected.iso2);
                                          setSelectedState(selected.iso2);
                                          field.onChange(selected.name);
                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {allCountries?.map((country: Country) => (
                                             <SelectItem
                                                key={country?.id}
                                                value={JSON.stringify({ name: country.name, iso2: country.iso2 })}
                                             >
                                                {country.name}
                                             </SelectItem>
                                          ))}
                                       </SelectContent>
                                    </Select>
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
                              name="shippingCountry"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>Country</FormLabel>
                                    <Select
                                       onValueChange={(value) => {
                                          const selected = JSON.parse(value);
                                          console.log("Selected Country Name:", selected.name);
                                          console.log("Selected Country ISO2:", selected.iso2);
                                          setSelectedState(selected.iso2);
                                          field.onChange(selected.name);
                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {allCountries?.map((country: Country) => (
                                             <SelectItem
                                                key={country?.id}
                                                value={JSON.stringify({ name: country.name, iso2: country.iso2 })}
                                             >
                                                {country.name}
                                             </SelectItem>
                                          ))}
                                       </SelectContent>
                                    </Select>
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
                                 onClick={() => form.setValue('shippingMethod', item.value)}

                                 className={`h-32 border rounded-md p-5 cursor-pointer ${selectedShipping === item?.value ? 'border-red-600' : 'border-gray-300'}`}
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
                                          onValueChange={(val) => field.onChange(Number(val))}
                                          value={String(field.value)} 
                                          className="flex flex-col space-y-2"
                                       >
                                          {paymentMethods.map((method) => (
                                             <FormItem key={method.id} className="flex items-center space-x-3 space-y-0">
                                                <FormControl>
                                                   <RadioGroupItem
                                                      {...field}
                                                      value={String(method.value)} // Ensure it's a string for the UI
                                                   />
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
                  <div className='lg:w-[30%] h-fit flex flex-col p-5 gap-5 border rounded-md shadow-md'>
                     <h1 className='font-semibold text-xl'>Order Summary</h1>

                     {cart?.map((invoice, idx) => (
                        <div key={idx} className='flex flex-row items-start gap-5 border-b-2 p-2'>

                           <Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src={invoice?.image} alt='dress' />
                           <div className='flex-1 flex flex-col gap-2 w-full'>
                              <div className=' flex flex-row items-center justify-between w-full'>
                                 <h1 className='font-semibold '>{invoice.name}</h1>
                              </div>

                              <span className='text-gray-400 text-sm w-full flex gap-2'><h1>Variation: {invoice?.variation} </h1></span>
                              <div className='flex flex-col gap-3 w-full'>
                                 <>
                                    <span className='text-sm'>Qty: {invoice.quantity} </span>
                                    <span className='text-sm'>Amount: {(invoice.quantity * invoice.price).toFixed(2)} BDT</span>
                                 </>

                              </div>


                           </div>



                        </div>)
                     )}

                     <div className=' flex flex-col  gap-3'>


                        <div className='flex justify-between'><h1>SubTotal</h1><h1>{calculationResult?.totalPrice} BDT</h1></div>
                        <hr />
                        <div className='flex justify-between'><h1>Vat Included</h1><h1>{calculationResult?.single_product_totalVat} BDT</h1></div>
                        <hr />
                        <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{calculationResult?.single_product_totalDiscount} BDT</h1></div>
                        <hr />

                        <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>{calculationResult?.product_sum_without_delivery_charge} BDT</h1></div>

                        <div className="flex items-start gap-3">
                           <FormField
                              control={form.control}
                              name="terms"
                              render={({ field }) => (
                                 <FormItem className='flex flex-row items-start gap-2 my-5'>

                                    <FormControl className="grid gap-2">
                                       <Checkbox
                                          id="terms-2"
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                       />
                                       {/*  */}
                                    </FormControl>
                                    <FormLabel>Accept terms and conditions</FormLabel>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />


                        </div>
                        <Button type='submit' variant="default" className='w-full cursor-pointer'>
                           Confirm Order
                        </Button>

                     </div>



                  </div>

               </div>
            </form>
         </Form>
      </div>
   );
}

export default CartCheckout;
