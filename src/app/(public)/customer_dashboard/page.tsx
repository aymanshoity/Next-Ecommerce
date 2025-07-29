"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { title } from 'process'
import React from 'react'
import DashMenu from './_components/DashMenu'
import * as lucideIcons from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '@/redux/features/user/userSlice'
import { signOutAction } from "@/features/auth/actions/actions"
import { Button } from '@/components/ui/button'
import { Separator } from "@/components/ui/separator"
function CustomerDashboard() {
  const pathname = usePathname()
  const dispatch = useDispatch();
  const router = useRouter()
  const user=useSelector((state:any)=>state.user.userInfo)
  const handleSignOut = () => {
    dispatch(logout());
  };
  const navItems = [
    { title: 'Profile', path: '/customer_dashboard/profile', icon: 'UserRoundPen' },
    { title: 'Address', path: '/customer_dashboard/address', icon: 'MapPinHouse' },
    { title: 'Order History', path: '/customer_dashboard/order_history', icon: 'NotebookPen' },
    { title: 'Return Policy', path: '/customer_dashboard/return_policy', icon: 'RotateCcw' },
    { title: 'Terms & Conditions', path: '/customer_dashboard/terms&condition', icon: 'ClipboardCheck' },
  ];
  const iconMap = navItems.reduce((acc, item) => {
    const Icon = lucideIcons[item.icon as keyof typeof lucideIcons];
    // Only add if Icon is a valid React component (function or object with $$typeof)
    if (
      typeof Icon === 'function' ||
      (typeof Icon === 'object' && Icon !== null && '$$typeof' in Icon)
    ) {
      acc[item.icon] = Icon as React.ElementType;
    }
    return acc;
  }, {} as Record<string, React.ElementType>);
  return (
    <div className='lg:hidden  bg-white md:p-4  '>
      <div className="flex gap-5 mb-4">
        <div>
          <Avatar className="md:size-20 size-16">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
        <div>
          <h1 className='md:text-3xl text-lg font-semibold mb-2'>{user?.name ? user?.name: 'Shoity'}</h1>
          <Separator />
          <p className='md:text-sm text-[10px] text-gray-500 mt-2'>{user?.email}</p>
        </div>
      </div>
      <div className=' rounded-md w-full grid md:grid-cols-3 grid-cols-2 gap-5   mt-10'>
        {navItems.map((item) => {
          const Icon = iconMap[item?.icon];
          return (
            <div
              key={item.path}
              className={`p-2 rounded-md cursor-pointer border shadow-md  ${pathname === item.path
                ? 'bg-stone-200 font-semibold'
                : 'hover:underline'
                }`}
            >
              <Link href={item.path} className='flex flex-col items-center'> {Icon && <Icon className={``} size={20} />} <h1 className='text-center text-sm'>{item.title}</h1></Link>
            </div>
          )
        })}
        <div

          className={`p-2 rounded-md cursor-pointer border shadow-md `}
        >
          <form action={signOutAction}>
            <button
              className='w-full cursor-pointer flex flex-col items-center'
              type='submit'
            >
              <lucideIcons.LogOut size={20} />
              <h1 className='text-center text-sm'>Sign Out</h1>
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}

export default CustomerDashboard