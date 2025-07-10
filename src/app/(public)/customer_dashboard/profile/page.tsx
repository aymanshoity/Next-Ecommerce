'use client'
import React from 'react'
import { useForm, SubmitHandler, Controller } from "react-hook-form"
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
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import ChangePhoneNumber from './_components/ChangePhoneNumber'
import { useDispatch } from 'react-redux'

type Inputs = {
  username: string;
  email: string;
  phone: string;
  gender: string;
}

function CustomerProfile() {
  const form = useForm<Inputs>({
    defaultValues: {
      username: "",
      email: "",
      phone: "",
      gender: "",
    }
  });
  const dispatch=useDispatch()
  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data)
  
  };

  return (
    <div className='w-full'>
      <h1 className='text-center lg:hidden my-10 font-semibold text-2xl'>My Profile</h1>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='grid lg:grid-cols-2 grid-cols-1 gap-5'>
          {/* Username Field */}
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User Name</FormLabel>
                <FormControl>
                  <Input 
                    type="text" 
                    placeholder="Username"  
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
            rules={{ required: "Username is required" }}
          />

          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input 
                    type="email" 
                    placeholder="Email"  
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
            rules={{ 
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
              }
            }}
          />

          {/* Phone Field */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input 
                    type="tel" 
                    placeholder="Phone Number"  
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
            rules={{ 
              required: "Phone number is required",
              pattern: {
                value: /^[0-9+\- ]+$/,
                message: "Invalid phone number"
              }
            }}
          />

          {/* Gender Field */}
          <FormField 
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Gender</FormLabel>
                <Select  onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Gender</SelectLabel>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
            rules={{ required: "Gender is required" }}
          />

          <Button variant={'default'} type="submit" className='w-fit'>Submit</Button>
        </form>
      </Form>
      
      <ChangePhoneNumber />
    </div>
  )
}

export default CustomerProfile