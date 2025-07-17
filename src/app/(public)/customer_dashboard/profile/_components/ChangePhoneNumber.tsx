"use client"
import { Input } from "@/components/ui/input"
import React, { useState } from 'react'
import { useForm, SubmitHandler, Controller } from "react-hook-form"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { useDispatch, useSelector } from "react-redux"
import { updateUserProfile } from "@/redux/features/user/userSlice"
import { toast } from "sonner"
import { set } from "zod"

type Inputs = {
  phone: string,
  terms_condition: boolean,
}

type profileProps = {
  reload: boolean,
  setReload: React.Dispatch<React.SetStateAction<boolean>>,
}

function ChangePhoneNumber({ reload, setReload }: profileProps) {
  const dispatch=useDispatch()
  const user=useSelector((state:any)=>state.user?.userInfo)
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data)
    dispatch(updateUserProfile({ ...user,phone: data.phone }))
    setReload(!reload)
    setIsChecked(!isChecked) // Reset checkbox state after submission
    toast("Updated", { description: `Phone Number Updated`, })
  }

  const [isChecked, setIsChecked] = useState(false)

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className='grid grid-cols-1 gap-5'>

        <div className="flex items-center space-x-2 my-10">
          <Checkbox
            id="terms"
            checked={isChecked}
            onCheckedChange={(checked) => setIsChecked(!!checked)}
            {...register("terms_condition", { required: true })}
          />
          <label
            htmlFor="terms"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Change Phone Number
          </label>
        </div>

        {isChecked && (
          <div className="flex flex-col gap-5">
            <div className="grid w-full items-center gap-4">
              <Label>Phone Number</Label>

              {/* Use Controller for PhoneInput */}
              <Controller
                control={control}
                name="phone"
                rules={{ required: true }}
                render={({ field }) => (
                  <PhoneInput
                    country={'bd'}
                    value={field.value}
                    onChange={(phone) => field.onChange(phone)}
                    inputProps={{
                      name: 'phone',
                      required: true,
                      className: "lg:w-1/2 p-2 pl-12 border border-stone-300 rounded-md" // you can style it
                    }}
                    
                  />
                )}
              />

              {errors.phone && <span className="text-red-500 text-xs">This field is required</span>}
            </div>

            <Button variant={'default'} type="submit" className='w-fit'>
              Submit
            </Button>
          </div>
        )}
      </form>
    </div>
  )
}

export default ChangePhoneNumber
