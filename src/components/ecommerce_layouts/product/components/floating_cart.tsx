"use client"
import { Button } from '@/components/ui/button'
import { Loader2, Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import React, { JSX, useState } from 'react'



function FloatingCart() {
  const [count, setCount] = useState(1)
  const [content, setContent] = useState<string | JSX.Element>('Add to Cart')
  const [disabled, setDisabled] = useState(false)
  return (
    <div className='hidden bg-white shadow-2xl border h-20 w-full fixed bottom-0 left-0  z-30 flex  items-center justify-between px-10'>
      <div className='flex items-center gap-5'>
        <Image className='border border-white' src="/product_image/bag.png" width={50} height={60} alt="cart" />
        <div>
          <p className=''>Product name</p>
          <p className=''>34 $</p>
        </div>
      </div>
   
        <div className='flex flex-row items-center  justify-center  gap-5'>
          <div className='flex items-center gap-5 border rounded-md'>
            <Button variant="ghost" onClick={() => {
              if (count === 1) return setCount(1)
              else return setCount(count - 1)
            }}>
              <Minus />
            </Button>
            <span>{count}</span>
            <Button variant="ghost" onClick={() => {
              return setCount(count + 1)
            }}>
              <Plus />
            </Button>
          </div>
          <Button disabled={disabled} onClick={() => {
            setDisabled(true)
            setTimeout(() => setContent(<span className='flex gap-3'><Loader2 className="animate-spin" />
              Please wait</span>), 3000)

          }}>{content}</Button>
        </div>

     
    </div>
  )
}

export default FloatingCart