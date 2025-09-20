"use client";
import countryListData from '../../../../../../country_state_city.json'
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
import { toast } from "sonner"
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from "@/components/ui/select";
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, } from "@/components/ui/form";
import { getAllCountries, getSpecificCountryStates, getSpecificStateCities, } from '@/actions/locationAction';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { BillingData, billingSchema } from './_components/billingSchema';
import { submitOrder } from '@/actions/invoiceAction';
import { clearCart, setDeliveryMethod } from '@/redux/features/cart/cartSlice';
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs';
import { pushToCheckout } from '@/lib/gtm';

const shippingMethods = [
   {
      id: 1,
      value: 1,
      title: "Inside State",
      name: "inside_state",
      deliveryTime: "2–5 business days",
      cost: 200,
   },
   {
      id: 2,
      value: 2,
      title: "Outside State",
      name: "outside_state",
      deliveryTime: "8–10 business days",
      cost: 300,
   },
   {
      id: 3,
      value: 3,
      title: "Store PickUp",
      name: "in_store_pickup",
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
   id: string | number;
   name: string;
   iso2: string;
   states?: State[];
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

const countryList: Country[] = countryListData as Country[];
type Inputs = {
   coupon: string;
   name: string;
   email: string;
   contactNumber: number;
   billingAddress: string;
   billingCountry: string;
   billingState: string;
   billingCity: string;
   billingPostalCode: string;
   billingPhone: number;
   shippingAddress: string;
   shippingCountry: string;
   shippingState: string;
   shippingCity: string;
   shippingPostalCode: string;
   shippingPhone: number;
   shippingMethod: string;
   paymentMethod: string;
   terms: boolean;
};

function CartCheckout() {
   const [itemIndex, setItemIndex] = useState(0);
   const [selectedCountryId, setSelectedCountryId] = useState<string | number | null>(null);
   const [selectedShippingCountryId, setSelectedShippingCountryId] = useState<string | number | null>(null);
   const [selectedState, setSelectedState] = useState<(State & { cities?: City[] }) | null>(null);
   const [selectedShippingState, setSelectedShippingState] = useState<(State & { cities?: City[] }) | null>(null);
   const user = useSelector((state: any) => state.user?.userInfo)
   const dispatch = useDispatch()
   // ✅ Derived state
   const selectedCountryObj = countryList.find(
      (country) => country.id === selectedCountryId
   );
   const selectedShippingCountryObj = countryList.find(
      (country) => country.id === selectedShippingCountryId
   );

   const router = useRouter()
   const cart = useSelector((state: RootState) => state.cart.cart)
   const calculationResult = useSelector((state: RootState) => state.cart.calculationResult);
   // const clearCart = useSelector((state: RootState) => state.cart.);
   const couponCode = "DISCOUNT10"
   const couponCodeInput = useRef(' ')

   const form = useForm<BillingData>({
      resolver: zodResolver(billingSchema),
      defaultValues: {
         coupon: '',
         name: user?.name || "",
         email: user?.email || "",
         contactNumber: user?.phone || "",
         billingAddress: user.address1 ?? "",
         billingCountry: user.country1 ?? "",
         billingState: user.state1 ?? "",
         billingCity: user.city1 ?? "",
         billingPostalCode: user.postalCode1 ?? "",
         billingPhone: user?.phone || "",
         shippingAddress: "",
         shippingCountry: "",
         shippingState: "",
         shippingCity: "",
         shippingPostalCode: "",
         shippingPhone: '',
         shippingMethod: shippingMethods[0]?.title || "",
         paymentMethod: paymentMethods[0]?.label || "",
         terms: false,
      }
   });
   useEffect(() => {
      if (user) {
         let selected1: Country | undefined;
         let selected2: Country | undefined;

         if (user.country1) {
            selected1 = countryList.find(c => c.name === user.country1);
            if (selected1) {
               setSelectedCountryId(selected1.id);
               if (user.state1) {
                  const state1 = selected1.states?.find(s => s.name === user.state1);
                  if (state1) {
                     setSelectedState(state1);
                  }
               }
            }
         }

         if (user.country2) {
            selected2 = countryList.find(c => c.name === user.country2);
            if (selected2) {
               setSelectedShippingCountryId(selected2.id);
               if (user.state2) {
                  const state2 = selected2.states?.find(s => s.name === user.state2);
                  if (state2) {
                     setSelectedShippingState(state2);
                  }
               }
            }
         }

         // Reset form with user data
         form.reset({
            coupon: '',
            name: user?.name || "",
            email: user?.email || "",
            contactNumber: user?.phone || "",
            billingAddress: user.address1 ?? "",
            billingCountry: user.country1 ?? "",
            billingState: user.state1 ?? "",
            billingCity: user.city1 ?? "",
            billingPostalCode: user.postalCode1 ?? "",
            billingPhone: user?.phone || "",
            shippingAddress: "",
            shippingCountry: "",
            shippingState: "",
            shippingCity: "",
            shippingPostalCode: "",
            shippingPhone: '',
            shippingMethod: shippingMethods[0]?.title || "",
            paymentMethod: paymentMethods[0]?.label || "",
            terms: false,
         });
      }
   }, [user, form]);
   const selectedShipping = form.watch("shippingMethod");
   var currentdate = new Date();
   var invoiceNumber =
      currentdate.getDate().toString() +
      (currentdate.getMonth() + 1).toString() +
      currentdate.getFullYear().toString() +
      currentdate.getHours().toString() +
      currentdate.getMinutes().toString() +
      currentdate.getSeconds().toString();
   console.log(form.formState.errors);

   const onSubmit = (data: BillingData) => {

      // console.log("Form Data:", data);
      const generatedInvoice = {
         invoice_number: invoiceNumber,
         bill: calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge ?? 0,
         due: 0,
         payment: calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge ?? 0,
         discount: 0,
         payment_method: data?.paymentMethod,
         delivery_method: data?.shippingMethod,
         shippingAddress: {
            phone: data?.shippingPhone,
            name: data?.name,
            email: data?.email,
            address: data?.shippingAddress,
            city: data?.shippingCity,
            postalCode: data?.shippingPostalCode,
            state: data?.shippingState,
            country: data?.shippingCountry
         },
         billingAddress: {
            phone: data?.billingPhone,
            name: data?.name,
            email: data?.email,
            address: data?.billingAddress,
            city: data?.billingCity,
            postalCode: data?.billingPostalCode,
            state: data?.billingState,
            country: data?.billingCountry
         },
         products: cart?.map((item: any, idx: number) => {
            return (
               {
                  product_variation_id: item?.id,
                  price: item?.price,
                  quantity: item?.quantity,
               }
            )
         })
      }
      submitOrder(generatedInvoice)
         .then(result => {
            // console.log(result)
            if (result !== undefined) {
               dispatch(clearCart())
               toast("Purchase Successful!!!", {
                  description: "Your order has been placed!",
                  // action: {
                  //    label: "Undo",
                  //    onClick: () => console.log("Undo"),
                  // },
               })
               pushToCheckout(
                  invoiceNumber,
                  currentdate.toISOString(),
                  calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge ?? 0,
                  0,
                  calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge ?? 0,
                  0,
                  data?.paymentMethod,
                  data?.shippingMethod,
                  "BDT",
                  data?.name,
                  data?.email,
                  data?.billingPhone,
                  data?.billingAddress,
                  cart?.map((item: any, idx: number) => ({
                     product_variation_id: item?.id,
                     price: item?.price,
                     quantity: item?.quantity,
                  })),
            
               )
               { user?.email && router.push(`/customer_dashboard/invoice/${result?.id}`) }
               { !user?.email && router.push(`/`) }

            }
         })




   };

   return (
      <div className='component-gap w-full'>
         <div className='flex flex-row  items-start  justify-between  '>
            <Breadcrumbs
               routeArray={[
                  { label: 'Cart', href: `/cart` },
                  { label: 'Checkout', href: `/cart/1` },
               ]}
            />
            <Link href='/shop'>
               <Button variant="outline" className='cursor-pointer'>
                  <ArrowLeft /> Continue Shopping
               </Button>
            </Link>
         </div>

         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
               <div className='flex lg:flex-row flex-col gap-5 component-gap '>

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
                        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mt-5'>

                           <FormField
                              control={form.control}
                              name="billingAddress"
                              render={({ field }) => (
                                 <FormItem className="md:col-span-3">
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
                                       value={field.value}
                                       onValueChange={(value) => {
                                          const selected = countryList.find(c => c.name === value);
                                          if (selected) {
                                             // console.log('Selected Country:', selected);
                                             setSelectedCountryId(selected.id);
                                             field.onChange(selected.name);
                                          }


                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {countryList.map((country) => (
                                             <SelectItem
                                                key={country.id}
                                                value={country.name}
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
                           {/* state */}
                           <FormField
                              control={form.control}
                              name="billingState"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>State *</FormLabel>
                                    <Select
                                       value={field.value}
                                       onValueChange={(value) => {
                                          const selected = selectedCountryObj?.states?.find(s => s.name === value);
                                          if (selected) {
                                             // console.log("Selected State", selected);
                                             setSelectedState(selected);
                                             field.onChange(selected.name);
                                          }

                                       }}
                                       disabled={!selectedCountryObj?.states?.length}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a state" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {selectedCountryObj?.states?.map((state) => (
                                             <SelectItem
                                                key={state.id}
                                                value={state.name}
                                             >
                                                {state.name}
                                             </SelectItem>
                                          ))}
                                       </SelectContent>
                                    </Select>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />
                           {/* city */}
                           <FormField
                              control={form.control}
                              name="billingCity"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>City *</FormLabel>
                                    <Select
                                       value={field.value}
                                       onValueChange={(value) => {
                                          field.onChange(value);
                                       }}
                                       disabled={!selectedState?.cities?.length}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a city" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {selectedState?.cities?.map((city) => (
                                             <SelectItem
                                                key={city.id}
                                                value={city.name}
                                             >
                                                {city.name}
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
                        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mt-5'>

                           <FormField
                              control={form.control}
                              name="shippingAddress"
                              render={({ field }) => (
                                 <FormItem className="md:col-span-3">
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
                                          const selected = countryList.find(c => c.name === value);
                                          // console.log('Selected Country:', selected);
                                          if (selected) {
                                             setSelectedShippingCountryId(selected.id);
                                             field.onChange(selected.name);
                                          }

                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {countryList.map((country) => (
                                             <SelectItem
                                                key={country.id}
                                                value={country.name}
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
                              name="shippingState"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>State</FormLabel>
                                    <Select
                                       onValueChange={(value) => {
                                          const selected = selectedShippingCountryObj?.states?.find(s => s.name === value);
                                          // console.log("Selected State", selected);
                                          if (selected) {
                                             setSelectedShippingState(selected);
                                             field.onChange(selected?.name);
                                          }
                                       }}
                                       disabled={!selectedShippingCountryObj?.states?.length}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {selectedShippingCountryObj?.states?.map((state) => (
                                             <SelectItem
                                                key={state.id}
                                                value={state.name}
                                             >
                                                {state.name}
                                             </SelectItem>
                                          ))}
                                       </SelectContent>
                                    </Select>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           />
                           {/* city */}
                           <FormField
                              control={form.control}
                              name="shippingCity"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>City</FormLabel>
                                    <Select
                                       onValueChange={(value) => {

                                          field.onChange(value);

                                       }}
                                       disabled={!selectedShippingState?.cities?.length}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent className='w-full'>
                                          {selectedShippingState?.cities?.map((city) => (
                                             <SelectItem
                                                key={city.id}
                                                value={city.name}
                                             >
                                                {city.name}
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
                                 onClick={() => {
                                    form.setValue('shippingMethod', item?.title ?? "")
                                    dispatch(setDeliveryMethod(item?.name))
                                 }}

                                 className={`h-32 border rounded-md p-5 cursor-pointer ${selectedShipping === item?.title ? 'border-red-600' : 'border-gray-300'}`}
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
                                          onValueChange={(val) => field.onChange(val)}
                                          value={String(field.value)}
                                          className="flex flex-col space-y-2"
                                       >
                                          {paymentMethods.map((method) => (
                                             <FormItem key={method.id} className="flex items-center space-x-3 space-y-0">
                                                <FormControl>
                                                   <RadioGroupItem
                                                      {...field}
                                                      value={String(method.label)} // Ensure it's a string for the UI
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


                        <h1 className='font-semibold text-xl'>Order Summary</h1>

                        <div className='flex justify-between'><h1>SubTotal</h1><h1>$ {calculationResult?.subTotalPrice} </h1></div>
                        <hr />
                        <div className='flex justify-between'><h1>Vat Included</h1><h1>$ {calculationResult?.totalIncludedVat}</h1></div>
                        <div className='flex justify-between'><h1>Vat Excluded</h1><h1>$ {calculationResult?.totalExcludedVat}</h1></div>
                        <hr />
                        <div className='flex justify-between'><h1>Discounted Amount</h1><h1>{calculationResult?.couponDiscount_productTotalDiscount}</h1></div>

                        <hr />
                        <div className='flex justify-between'><h1>Delivery Charge</h1><h1>{calculationResult?.deliveryCharge}</h1></div>
                        <hr />
                        <div className='flex justify-between font-bold'><h1>Total Amount</h1><h1>$ {calculationResult?.subtotal_withVAT_withDiscount_withDeliveryCharge}</h1></div>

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
