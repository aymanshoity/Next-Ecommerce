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
   contactNumber: string;
   billingAddress: string;
   billingCountry: string;
   // billingState: string;
   // billingCity: string;
   billingPostalCode: string;
   billingPhone: string;
   shippingAddress: string;
   shippingCountry: string;
   // shippingState: string;
   // shippingCity: string;
   shippingPostalCode: string;
   shippingPhone: string;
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
   const { data: allCountries, isLoading: countryLoading } = useQuery({
      queryKey: ['getAllCountries'],
      queryFn: getAllCountries,
   });



   const { data: allStates, isLoading: statesLoading, refetch: refetchStates, } = useQuery({
      queryKey: ['getSpecificCountryStates', { state: selectedState }],
      // queryKey: ['getSpecificCountryStates', { state: countryCodes.current.state }],
      queryFn: getSpecificCountryStates,
   });
   const { data: allCities, isLoading: citiesLoading, refetch: refetchCities, } = useQuery({
      queryKey: ['getSpecificStateCities', { state: selectedState, city: selectedCity }],
      // queryKey: ['getSpecificStateCities', { state: countryCodes.current.state, city: countryCodes.current.city }],
      queryFn: getSpecificStateCities,
   });


   const form = useForm<Inputs>({
      defaultValues: {
         coupon: '',
         name: "",
         email: "",
         contactNumber: "",
         billingAddress: "",
         billingCountry: "",
         // billingState: "",
         // billingCity: "",
         billingPostalCode: "",
         billingPhone: "",
         shippingAddress: "",
         shippingCountry: "",
         // shippingState: "",
         // shippingCity: "",
         shippingPostalCode: "",
         shippingPhone: "",
         shippingMethod: 1,
         paymentMethod: 1,
         terms: false
      }
   });

   const onSubmit: SubmitHandler<Inputs> = (data) => {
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
                                          // countryCodes.current.state = selected.iso2; // Store the selected country ISO2 for state queries
                                          refetchStates()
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
                           {/* <FormField
                              control={form.control}
                              name="billingState"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel className='w-full'>State</FormLabel>
                                    <Select
                                       onValueChange={(value) => {
                                          const selected = JSON.parse(value);
                                          console.log("Selected State Name:", selected.name);
                                          console.log("Selected State ISO2:", selected.iso2);
                                          setSelectedCity(selected.iso2);
                                          // countryCodes.current.city = selected.iso2; 
                                          refetchCities()
                                          field.onChange(selected.name);
                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a State" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent>
                                          {allStates?.map((state: State) => (
                                             <SelectItem
                                                key={state?.id}
                                                value={JSON.stringify({ name: state.name, iso2: state.iso2 })}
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
                           <FormField
                              control={form.control}
                              name="billingCity"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel className='w-full'>City</FormLabel>
                                    <Select
                                       onValueChange={(value) => {
                                          const selected = JSON.parse(value);
                                          console.log("Selected city Name:", selected.name);
                                          field.onChange(selected.name);
                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a country" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent>
                                          {(Array.isArray(allCities) ? allCities : []).map((city: City) => (
                                             <SelectItem
                                                key={city?.id}
                                                value={JSON.stringify({ name: city.name })}
                                             >
                                                {city.name}
                                             </SelectItem>
                                          ))}
                                       </SelectContent>
                                    </Select>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           /> */}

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
                                          // countryCodes.current.state = selected.iso2; // Store the selected country ISO2 for state queries
                                          refetchStates()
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
                           {/* <FormField
                              control={form.control}
                              name="shippingState"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>State</FormLabel>
                                   <Select
                                       onValueChange={(value) => {
                                          const selected = JSON.parse(value);
                                          console.log("Selected State Name:", selected.name);
                                          console.log("Selected State ISO2:", selected.iso2);
                                          setSelectedCity(selected.iso2);
                                          // countryCodes.current.city = selected.iso2; 
                                          refetchCities()
                                          field.onChange(selected.name);
                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a State" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent>
                                          {allStates?.map((state: State) => (
                                             <SelectItem
                                                key={state?.id}
                                                value={JSON.stringify({ name: state.name, iso2: state.iso2 })}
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
                           <FormField
                              control={form.control}
                              name="shippingCity"
                              render={({ field }) => (
                                 <FormItem>
                                    <FormLabel>City</FormLabel>
                                    <Select
                                       onValueChange={(value) => {
                                          const selected = JSON.parse(value);
                                          console.log("Selected city Name:", selected.name);
                                          field.onChange(selected.name);
                                       }}
                                    >
                                       <FormControl>
                                          <SelectTrigger className='w-full'>
                                             <SelectValue placeholder="Select a city" />
                                          </SelectTrigger>
                                       </FormControl>
                                       <SelectContent>
                                          {(Array.isArray(allCities) ? allCities : []).map((city: City) => (
                                             <SelectItem
                                                key={city?.id}
                                                value={JSON.stringify({ name: city.name })}
                                             >
                                                {city.name}
                                             </SelectItem>
                                          ))}
                                       </SelectContent>
                                    </Select>
                                    <FormMessage />
                                 </FormItem>
                              )}
                           /> */}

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
                  <div className='lg:w-[30%] h-fit flex flex-col p-5 gap-5 border rounded-md shadow-md'>
                     <h1 className='font-semibold text-xl'>Order Summary</h1>

                     {cart.map((invoice, idx) => (
                        <div key={idx} className='flex flex-row items-start gap-5 border-b-2 p-2'>

                           <Image style={{ height: '100%' }} className='rounded-md' width={120} height={180} src={invoice?.image} alt='dress' />
                           <div className='flex-1 flex flex-col gap-2 w-full'>
                              <div className=' flex flex-row items-center justify-between w-full'>
                                 <h1 className='font-semibold '>{invoice.name}</h1>
                              </div>

                              <span className='text-gray-400 text-xs w-full flex gap-2'><h1>Color:</h1> | <h1>Item: </h1></span>
                              <div className='flex flex-col gap-3 w-full'>
                                 <>
                                    <span className='text-sm'>Quantity: {invoice.quantity} </span>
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
