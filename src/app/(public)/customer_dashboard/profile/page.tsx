'use client'
import React, { useEffect } from 'react'
import { useForm, SubmitHandler, Controller } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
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
import { useDispatch, useSelector } from 'react-redux'
import { updateUserProfile } from '@/redux/features/user/userSlice'

type Inputs = {
  name: string;
  email: string;
  phone: string;
  gender: string;
}

function CustomerProfile() {
  const user=useSelector((state:any)=>state.user.userInfo)
  const [reload,setReload]=React.useState(false);
  const form = useForm<Inputs>({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      gender: user?.gender || "",
    }
  });
  useEffect(()=>{
    form.reset({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      gender: user?.gender || "",
  })
  },[reload])
  const dispatch=useDispatch()
  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data)
    dispatch(updateUserProfile(data))
    toast("Updated", { description: `User Profile Updated`, })
    form.reset({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      gender: user.gender || "",
    });
  };

  return (
    <div className='w-full'>
      <h1 className='text-center lg:hidden my-10 font-semibold text-2xl'>My Profile</h1>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='grid lg:grid-cols-2 grid-cols-1 gap-5'>
          {/* name Field */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User Name</FormLabel>
                <FormControl>
                  <Input 
                    type="text" 
                    placeholder="name"  
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
            rules={{ required: "name is required" }}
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
                  disabled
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
      
      <ChangePhoneNumber reload={reload} setReload={setReload} />
    </div>
  )
}

export default CustomerProfile