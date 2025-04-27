import Link from 'next/link'
import React from 'react'


function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
   return (
      <div className="flex">
      {/* Sidebar */}
      <div className="h-screen w-64 bg-white text-black p-6 border-r-2">
        {/* Logo or Title */}
        <h1 className="text-xl  font-semibold mb-10">My Profile</h1>

        {/* Menu Items */}
        <ul className="space-y-4">
          <Link href='/customer_dashboard'><li className="hover:underline p-2 rounded-md cursor-pointer">Dashboard</li></Link>
          <Link href='/customer_dashboard/profile'><li className="hover:underline p-2 rounded-md cursor-pointer">Profile</li></Link>
          <Link href='/customer_dashboard/order_history'><li className="hover:underline p-2 rounded-md cursor-pointer">Order History</li></Link>
          <Link href='/customer_dashboard/my_cart'><li className="hover:underline p-2 rounded-md cursor-pointer">My Cart</li></Link>
          <Link href='/customer_dashboard/my_wishlist'><li className="hover:underline p-2 rounded-md cursor-pointer">My Wishlist</li></Link>
          {/* <li  className="hover:underline p-2 rounded-md cursor-pointer">Logout</li> */}
          
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
       {children}
      </div>
    </div>
   )
}

export default CustomerDashboardLayout