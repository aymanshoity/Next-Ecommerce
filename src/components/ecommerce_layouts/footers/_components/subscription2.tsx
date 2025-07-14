"use client"
import React from 'react'
import { useForm, SubmitHandler, Controller } from "react-hook-form"
type Inputs = {
   email: string;

}

function Subscription2() {
   const {
      register,
      handleSubmit,
      watch, control,
      formState: { errors },
   } = useForm<Inputs>()
   const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)
   return (
      <div className="container-ecommerce flex flex-col md:items-start gap-3 items-center justify-center">
         <h1 className="text-2xl ">Join Our List</h1>
         <p className="md:text-left text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
         <div className='w-full'>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-row items-end justify-between">
               <div className="relative w-full flex-1">
                  <input type="text" {...register("email", { required: true })} className="peer h-[50px] border-b w-full  px-2 pt-4  focus:outline-none dark:bg-blue-500/20"  id="navigate_ui_input_55" placeholder="" />
                  <label className="absolute left-2 top-0.5 text-xs  duration-300 peer-placeholder-shown:left-2 peer-placeholder-shown:top-[50%] peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:left-2 peer-focus:top-0.5 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-black" htmlFor="navigate_ui_input_55">
                     Enter Email
                  </label>
               </div>
               <button type='submit' className="group relative z-10  p-2 overflow-hidden bg-black  text-white"><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform bg-white transition-transform duration-700 group-hover:scale-x-100 group-hover:duration-300"></span><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform bg-gray-700 transition-transform duration-500 group-hover:scale-x-100 group-hover:duration-700"></span><span className="absolute -inset-8 origin-left rotate-12 scale-x-0 transform  transition-transform duration-300 group-hover:scale-x-50 group-hover:duration-500"></span><span className="absolute z-10 text-center text-white opacity-0 duration-100 ease-out group-hover:opacity-100 group-hover:duration-700">Newsletter</span>Subscribe</button>
            </form>

         </div>
      </div>
   )
}

export default Subscription2;