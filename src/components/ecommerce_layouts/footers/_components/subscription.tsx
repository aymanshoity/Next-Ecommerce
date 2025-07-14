
"use client"
import React from 'react'
import { useForm, SubmitHandler, Controller } from "react-hook-form"
type Inputs = {
   email: string;

}

function Subscription() {
    const {
         register,
         handleSubmit,
         watch, control,
         formState: { errors },
      } = useForm<Inputs>()
      const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)
   return (
      <div className="container-ecommerce my-10   flex flex-col items-center justify-center gap-5 lg:gap-0">
         <form onSubmit={handleSubmit(onSubmit)} className='flex flex-row items-end justify-between  lg:w-[600px]'>
         <div className="relative w-full flex-1">
            <input type="text" className="peer h-[50px] border-b w-full  px-2 pt-4  focus:outline-none dark:bg-blue-500/20"  id="navigate_ui_input_55" placeholder="" />
            <label className="absolute left-2 top-0.5 text-xs  duration-300 peer-placeholder-shown:left-2 peer-placeholder-shown:top-[50%] peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:left-2 peer-focus:top-0.5 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-black" htmlFor="navigate_ui_input_55">
               Email
            </label>
         </div>
         <button type='submit' className="group relative z-10 md::h-12 h-10 w-32 overflow-hidden bg-black text-xl text-white"><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform bg-white transition-transform duration-700 group-hover:scale-x-100 group-hover:duration-300"></span><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform bg-gray-700 transition-transform duration-500 group-hover:scale-x-100 group-hover:duration-700"></span><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform  transition-transform duration-300 group-hover:scale-x-50 group-hover:duration-500"></span><span className="absolute z-10 text-center text-white opacity-0 duration-100 ease-out group-hover:opacity-100 group-hover:duration-700">Newsletter</span>Subscribe</button>
     
         </form>
       </div>
   )
}

export default Subscription