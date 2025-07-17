'use client'
import React, { useEffect, useState } from 'react'
import { useForm, SubmitHandler } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { Divide } from 'lucide-react'
import countryListData from '../../../../../country_state_city.json';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, } from "@/components/ui/form";
import { useDispatch, useSelector } from 'react-redux'
import { updateUserProfile } from '@/redux/features/user/userSlice'
import { toast } from "sonner"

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
  cities?: City[];
};

type City = {
  id: number;
  name: string;
};

type Inputs = {
  address1: string;
  country1: string;
  state1: string;
  city1: string;
  postalCode1: string;
  address2: string;
  country2: string;
  state2: string;
  city2: string;
  postalCode2: string;
}

const countryList: Country[] = countryListData as Country[];

function CustomerAddress() {
  const [selectedCountryId1, setSelectedCountryId1] = useState<string | number | null>(null);
  const [selectedState1, setSelectedState1] = useState<State | null>(null);
  const [selectedCountryId2, setSelectedCountryId2] = useState<string | number | null>(null);
  const [selectedState2, setSelectedState2] = useState<State | null>(null);
  
  const selectedCountryObj1 = countryList.find((country) => country.id === selectedCountryId1);
  const selectedCountryObj2 = countryList.find((country) => country.id === selectedCountryId2);
  
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user?.userInfo)
  
  const form = useForm<Inputs>({
    defaultValues: {
      address1: "",
      country1: "",
      state1: "",
      city1: "",
      postalCode1: "",
      address2: "",
      country2: "",
      state2: "",
      city2: "",
      postalCode2: "",
    }
  });

  useEffect(() => {
    if (user) {
      let selected1: Country | undefined;
      let selected2: Country | undefined;
      
      if (user.country1) {
        selected1 = countryList.find(c => c.name === user.country1);
        if (selected1) {
          setSelectedCountryId1(selected1.id);
          if (user.state1) {
            const state1 = selected1.states?.find(s => s.name === user.state1);
            setSelectedState1(state1 || null);
          }
        }
      }
      
      if (user.country2) {
        selected2 = countryList.find(c => c.name === user.country2);
        if (selected2) {
          setSelectedCountryId2(selected2.id);
          if (user.state2) {
            const state2 = selected2.states?.find(s => s.name === user.state2);
            setSelectedState2(state2 || null);
          }
        }
      }

      // Reset form with user data
      form.reset({
        address1: user.address1 ?? "",
        country1: user.country1 ?? "",
        state1: user.state1 ?? "",
        city1: user.city1 ?? "",
        postalCode1: user.postalCode1 ?? "",
        address2: user.address2 ?? "",
        country2: user.country2 ?? "",
        state2: user.state2 ?? "",
        city2: user.city2 ?? "",
        postalCode2: user.postalCode2 ?? "",
      });
    }
  }, [user, form]);

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data)
    dispatch(updateUserProfile(data))
    toast("Updated", { description: `User Address Updated`, })
  };

  return (
    <div className='w-full'>
      <h1 className='text-center lg:hidden my-10 font-semibold text-2xl'>My Location</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='grid lg:grid-cols-2 grid-cols-1 gap-5'>
          {/* Address 1 Section */}
          <div className='grid grid-cols-1 gap-5 mt-5'>
            <FormField
              control={form.control}
              name="address1"
              render={({ field }) => (
                <FormItem className="">
                  <FormLabel>Address 1</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="country1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country 1</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      const selected = countryList.find(c => c.name === value);
                      if (selected) {
                        setSelectedCountryId1(selected.id);
                        setSelectedState1(null);
                        field.onChange(value);
                        form.setValue('state1', '');
                        form.setValue('city1', '');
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
              name="state1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State 1</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      const selected = selectedCountryObj1?.states?.find(s => s.name === value);
                      if (selected) {
                        setSelectedState1(selected);
                        field.onChange(value);
                        form.setValue('city1', '');
                      }
                    }}
                    disabled={!selectedCountryObj1?.states?.length}
                  >
                    <FormControl>
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder="Select a state" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className='w-full'>
                      {selectedCountryObj1?.states?.map((state) => (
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

            <FormField
              control={form.control}
              name="city1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City 1</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                    }}
                    disabled={!selectedState1?.cities?.length}
                  >
                    <FormControl>
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder="Select a city" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className='w-full'>
                      {selectedState1?.cities?.map((city) => (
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
              name="postalCode1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Postal Code 1</FormLabel>
                  <FormControl>
                    <Input placeholder="Postal Code" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <hr className='lg:hidden' />

          {/* Address 2 Section */}
          <div className='grid grid-cols-1 gap-5 mt-5'>
            <FormField
              control={form.control}
              name="address2"
              render={({ field }) => (
                <FormItem >
                  <FormLabel>Address 2</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="country2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country 2</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      const selected = countryList.find(c => c.name === value);
                      if (selected) {
                        setSelectedCountryId2(selected.id);
                        setSelectedState2(null);
                        field.onChange(value);
                        form.setValue('state2', '');
                        form.setValue('city2', '');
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
              name="state2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State 2</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      const selected = selectedCountryObj2?.states?.find(s => s.name === value);
                      if (selected) {
                        setSelectedState2(selected);
                        field.onChange(value);
                        form.setValue('city2', '');
                      }
                    }}
                    disabled={!selectedCountryObj2?.states?.length}
                  >
                    <FormControl>
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder="Select a state" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className='w-full'>
                      {selectedCountryObj2?.states?.map((state) => (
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

            <FormField
              control={form.control}
              name="city2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City 2</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                    }}
                    disabled={!selectedState2?.cities?.length}
                  >
                    <FormControl>
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder="Select a city" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className='w-full'>
                      {selectedState2?.cities?.map((city) => (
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
              name="postalCode2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Postal Code 2</FormLabel>
                  <FormControl>
                    <Input placeholder="Postal Code" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button variant={'default'} type="submit" className='w-fit'>Submit</Button>
        </form>
      </Form>
    </div>
  )
}

export default CustomerAddress;