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
  address1: string,
  country1: string,
  postal_code1: string,
  address2: string,
  country2: string,
  postal_code2: string,

}

function CustomerAddress() {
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
      <h1 className='text-center lg:hidden my-10 font-semibold text-2xl'> My Location</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='grid lg:grid-cols-2 grid-cols-1 gap-5'>
        {/* register your input into the hook by invoking the "register" function */}
        <div className='flex flex-col gap-5'>
          <div className="grid w-full  items-center gap-4">
            <Label >Address 1</Label>
            <Input type="text" placeholder="address1"  {...register("address1", { required: true })} />
            {errors.address1 && <span className="text-red-500 text-xs">This field is required</span>}
          </div>
          <div className="grid w-full  items-center gap-4">
            <Label >Country 1</Label>
            <Input type="text" placeholder="country1"  {...register("country1", { required: true })} />
            {errors.country1 && <span className="text-red-500 text-xs">This field is required</span>}
          </div>
          <div className="grid w-full  items-center gap-4">
            <Label >Postal Code 1</Label>
            <Input type="text" placeholder="postal_code1"  {...register("postal_code1", { required: true })} />
            {errors.postal_code1 && <span className="text-red-500 text-xs">This field is required</span>}
          </div>
        </div>
        <hr className='lg:hidden ' />
        <div className='flex flex-col gap-5'>
          <div className="grid w-full  items-center gap-4">
            <Label >Address 2</Label>
            <Input type="text" placeholder="address2"  {...register("address2")} />
            {errors.address2 && <span className="text-red-500 text-xs">This field is required</span>}
          </div>
          <div className="grid w-full  items-center gap-4">
            <Label >Country 2</Label>
            <Input type="text" placeholder="country2"  {...register("country2")} />
            {errors.country2 && <span className="text-red-500 text-xs">This field is required</span>}
          </div>
          <div className="grid w-full  items-center gap-4">
            <Label >Postal Code 2</Label>
            <Input type="text" placeholder="postal_code2"  {...register("postal_code2")} />
            {errors.postal_code2 && <span className="text-red-500 text-xs">This field is required</span>}
          </div>
        </div>







        <Button variant={'default'} type="submit" className='w-fit'>Submit</Button>






      </form>


    </div>
  )
}

export default CustomerAddress