import { Separator } from '@/components/ui/separator'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

type Props = {}

const categories = [
  { icon: '/electronic_product_icons/tv.png', name: 'tv' },
  { icon: '/electronic_product_icons/action_camera.png', name: 'action_camera' },
  { icon: '/electronic_product_icons/bluetoot_speaker.png', name: 'bluetooth_speaker' },
  { icon: '/electronic_product_icons/charger_fan.png', name: 'charger_fan' },
  { icon: '/electronic_product_icons/drone.png', name: 'drone' },
  { icon: '/electronic_product_icons/earbuds.png', name: 'earbuds' },
  { icon: '/electronic_product_icons/earphone.png', name: 'earphone' },
  { icon: '/electronic_product_icons/gaming_console.png', name: 'gaming_console' },
  { icon: '/electronic_product_icons/gimble.png', name: 'gimble' },
  { icon: '/electronic_product_icons/mobile_accessories.png', name: 'mobile_accessories' },
  { icon: '/electronic_product_icons/mobile.png', name: 'mobile' },
  { icon: '/electronic_product_icons/portable_ssd.png', name: 'portable_ssd' },
  { icon: '/electronic_product_icons/portable_wifi_camera.png', name: 'portable_wifi_camera' },
  { icon: '/electronic_product_icons/smart_watch.png', name: 'smart_watch' },
  { icon: '/electronic_product_icons/trimmer.png', name: 'trimmer' },
  { icon: '/electronic_product_icons/weightscale.png', name: 'weightscale' },
  { icon: '/electronic_product_icons/weightscale.png', name: 'weightscale' },
  { icon: '/electronic_product_icons/weightscale.png', name: 'weightscale' },
];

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