'use client'
import React, { useState } from 'react'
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
import { Divide } from 'lucide-react'
import ChangePhoneNumber from './_components/ChangePhoneNumber'

type Inputs = {
  username: string,
  email: string,
  phone: string,
  gender: string,
  terms_condition: boolean,
}

function CustomerProfile() {
  const {
    register,
    handleSubmit,
    watch, control,
    formState: { errors },
  } = useForm<Inputs>()
  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)


  // console.log(watch("example"))
  return (
    <div className='w-full'>
      <h1 className='text-center lg:hidden my-10 font-semibold text-2xl'> My Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='grid lg:grid-cols-2 grid-cols-1 gap-5'>
        {/* register your input into the hook by invoking the "register" function */}
        <div className="grid w-full  items-center gap-4">
          <Label >User Name</Label>
          <Input type="text" placeholder="Username"  {...register("username", { required: true })} />
          {errors.username && <span className="text-red-500 text-xs">This field is required</span>}
        </div>



        <div className="grid w-full  items-center gap-4">
          <Label htmlFor="email">Email</Label>
          <Input type="email" id="email" placeholder="Email"  {...register("email", { required: true })} />
          {errors.email && <span className="text-red-500 text-xs">This field is required</span>}
        </div>

        <div className="grid w-full  items-center gap-4">
          <Label >Phone Number</Label>
          <Input type="text" placeholder="Phone Number"  {...register("phone", { required: true })} />
          {errors.phone && <span className="text-red-500 text-xs">This field is required</span>}
        </div>

        <div className="grid w-full items-center gap-4">
          <Label>Gender</Label>
          <Controller
            name="gender"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Gender</SelectLabel>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
          {errors.gender && <span className="text-red-500 text-xs">This field is required</span>}
        </div>


        <Button variant={'default'} type="submit" className='w-fit'>Submit</Button>






      </form>
     
            <ChangePhoneNumber/>
    </div>
  )
}

export default CustomerProfile