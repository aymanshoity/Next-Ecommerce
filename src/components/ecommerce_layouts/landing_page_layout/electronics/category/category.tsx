import { Separator } from '@/components/ui/separator'
import React from 'react'
import tv from  '../../../../../../public/electronic_product_icons/tv.png'
import action_camera from  '../../../../../../public/electronic_product_icons/action_camera.png'
import bluetooth_speaker from  '../../../../../../public/electronic_product_icons/bluetoot_speaker.png'
import charger_fan from  '../../../../../../public/electronic_product_icons/charger_fan.png'
import drone from  '../../../../../../public/electronic_product_icons/earbuds.png'
import earbuds from  '../../../../../../public/electronic_product_icons/earbuds.png'
import earphone from  '../../../../../../public/electronic_product_icons/earphone.png'
import gaming_console from  '../../../../../../public/electronic_product_icons/gaming_console.png'
import gimble from  '../../../../../../public/electronic_product_icons/gimble.png'
import mobile_accessories from  '../../../../../../public/electronic_product_icons/mobile_accessories.png'
import mobile from  '../../../../../../public/electronic_product_icons/mobile.png'
import portable_ssd from  '../../../../../../public/electronic_product_icons/portable_ssd.png'
import portable_wifi_camera from  '../../../../../../public/electronic_product_icons/portable_wifi_camera.png'
import smart_watch from  '../../../../../../public/electronic_product_icons/smart_watch.png'
import trimmer from  '../../../../../../public/electronic_product_icons/trimmer.png'
import weightscale from  '../../../../../../public/electronic_product_icons/weightscale.png'
import Image from 'next/image'
import Link from 'next/link'

type Props = {}

const categories = [
  { icon: tv, name: 'tv' },
  { icon: action_camera, name: 'action_camera' },
  { icon: bluetooth_speaker, name: 'bluetooth_speaker' },
  { icon: charger_fan, name: 'charger_fan' },
  { icon: drone, name: 'drone' },
  { icon: earbuds, name: 'earbuds' },
  { icon: earphone, name: 'earphone' },
  { icon: gaming_console, name: 'gaming_console' },
  { icon: gimble, name: 'gimble' },
  { icon: mobile_accessories, name: 'mobile_accessories' },
  { icon: mobile, name: 'mobile' },
  { icon: portable_ssd, name: 'portable_ssd' },
  { icon: portable_wifi_camera, name: 'portable_wifi_camera' },
  { icon: smart_watch, name: 'smart_watch' },
  { icon: trimmer, name: 'trimmer' },
  { icon: weightscale, name: 'weightscale' },
  { icon: tv, name: 'tv' },
  { icon: tv, name: 'tv' },
]

function TechCategory({ }: Props) {
  return (
    <div className='container-ecommerce  '>
      <h1 className='my-5 text-2xl'>All Categories</h1>
      {/* <Separator className="my-4 bg-black" /> */}

      <div className='grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 gap-5'>
        {categories.map((cat, idx) => (
          <Link
            key={idx}
            href={`/category/${cat.name}`}
            className='border hover:border-zinc-400 bg-[#eeeeee] p-5 rounded-md flex flex-col items-center justify-center'
          >
            <Image width={30} height={30} src={cat.icon} alt={cat.name} />
            <h1 className='text-xs capitalize mt-2 text-center px-2'>{cat.name.replace(/_/g, ' ')}</h1>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default TechCategory