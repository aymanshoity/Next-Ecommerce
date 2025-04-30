"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'


function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const navItems = [
    { name: 'Profile', path: '/customer_dashboard/profile' },
    { name: 'Address', path: '/customer_dashboard/address' },
    { name: 'Order History', path: '/customer_dashboard/order_history' },
    { name: 'Return Policy', path: '/customer_dashboard/return_policy' },
    { name: 'Terms & Conditions', path: '/customer_dashboard/terms&condition' },
  ]
  return (
    <div className="flex bg-stone-100 p-8">
      {/* Sidebar */}
      <div className="h-screen w-64  text-black p-6 ">
        {/* Logo or Title */}
        <h1 className="text-xl  font-semibold mb-10">My Profile</h1>

        {/* Menu Items */}
        <ul className="space-y-4">
        {navItems.map((item) => (
        <li
          key={item.path}
          className={`p-2 rounded-md cursor-pointer ${
            pathname === item.path
              ? 'bg-stone-200 font-semibold'
              : 'hover:underline'
          }`}
        >
          <Link href={item.path}>{item.name}</Link>
        </li>
      ))}
        </ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-white min-h-[400px]">
        {children}
      </div>
    </div>
  )
}

export default CustomerDashboardLayout