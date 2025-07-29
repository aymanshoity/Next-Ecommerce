"use client"
import BottomBar from '@/components/ecommerce_layouts/bottom_bar/bottom_bar'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'
import DashMenu from './_components/DashMenu'
import * as lucideIcons from 'lucide-react';
import { useDispatch } from 'react-redux'
import { logout } from '@/redux/features/user/userSlice'
import { signOutAction } from "@/features/auth/actions/actions"
import ProtectedRoute from '@/utils/Protected_Route/ProtectedRoute'
import Breadcrumbs from '@/components/breadcrumbs/breadcrumbs'

// Type definitions for better type safety
interface NavItem {
  title: string;
  path: string;
  icon: keyof typeof lucideIcons;
}

interface CustomerDashboardLayoutProps {
  children: React.ReactNode;
}

function CustomerDashboardLayout({ children }: CustomerDashboardLayoutProps) {
  const pathname = usePathname()
  const dispatch = useDispatch();
  const router = useRouter()
  const routes = pathname.split('/')
  console.log(routes)
  const lastRoute = routes[routes.length - 1];

  const formatted = lastRoute
    .split('_')                             // Split at underscores
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(' ');                             // Join with space

  const handleSignOut = async () => {
    alert('Signing out...');
    try {
      dispatch(logout());
      // Optional: Add redirect logic here if needed
      // router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navItems: NavItem[] = [
    { title: 'Profile', path: '/customer_dashboard/profile', icon: 'UserRoundPen' },
    { title: 'Address', path: '/customer_dashboard/address', icon: 'MapPinHouse' },
    { title: 'Order History', path: '/customer_dashboard/order_history', icon: 'NotebookPen' },
    { title: 'Return Policy', path: '/customer_dashboard/return_policy', icon: 'RotateCcw' },
    { title: 'Terms & Conditions', path: '/customer_dashboard/terms&condition', icon: 'ClipboardCheck' },
  ];

  // More robust icon mapping with fallback
  const getIcon = (iconName: keyof typeof lucideIcons) => {
    const Icon = lucideIcons[iconName];
    // Check if it's a valid React component
    if (typeof Icon === 'function' || (typeof Icon === 'object' && Icon !== null && '$$typeof' in Icon)) {
      return Icon as React.ElementType;
    }
    // Fallback to a default icon if the specified icon doesn't exist
    return lucideIcons.Circle as React.ElementType;
  };


  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-stone-100 -mx-[5.5%] ">
        <div className=" container-ecommerce md:pb-10 pb-5">
          <div className="md:py-10 py-5 ">
            <Breadcrumbs
              routeArray={[
                { label: formatted, href: pathname },
                // { label: `${routes[routes.length-1].charAt(0).toUpperCase() +routes[routes.length-1].slice(1)}`, href:`/customer_dashboard/${routes[routes.length-1]}` },
              ]}
            />
          </div>
          <div className="flex lg:flex-row  lg:gap-5 ">
            {/* Desktop Sidebar */}
            <aside className="lg:w-64 lg:h-screen lg:sticky lg:top-8 text-black p-6 hidden lg:block bg-white rounded-lg shadow-sm">
              {/* Logo or Title */}
              <h1 className="xl:text-xl text-lg font-semibold mb-10 text-stone-800">My Profile</h1>

              {/* Menu Items */}
              <nav>
                <ul className="space-y-2">
                  {navItems.map((item) => {
                    const Icon = getIcon(item.icon);
                    const isActive = pathname === item.path;

                    return (
                      <li key={item.path}>
                        <Link
                          href={item.path}
                          className={`flex items-center gap-3 p-3 rounded-md transition-all duration-200 ${isActive
                            ? 'bg-stone-200 font-semibold text-stone-900 shadow-sm'
                            : 'hover:bg-stone-50 hover:text-stone-900 text-stone-700'
                            }`}
                        >
                          <Icon size={20} className={isActive ? 'text-stone-900' : 'text-stone-600'} />
                          <span className="text-sm">{item.title}</span>
                        </Link>
                      </li>
                    );
                  })}

                  {/* Logout Button */}
                  <li className="pt-4 border-t border-stone-200 mt-6">
                    <form action={signOutAction}>
                      <button
                        type="submit"
                        className="cursor-pointer w-full flex items-center gap-3 p-3 rounded-md text-left transition-all duration-200 hover:bg-red-50 hover:text-red-700 text-stone-700"
                      >
                        <lucideIcons.LogOut size={20} className="text-stone-600" />
                        <span className="text-sm">Log out</span>
                      </button>
                    </form>
                  </li>
                </ul>
              </nav>
            </aside>

            {/* Mobile Menu (you can implement DashMenu here) */}
          

            {/* Main Content */}
            <main className="flex-1 bg-white rounded-lg shadow-sm min-h-[600px]">
              <div className="p-6 lg:p-8">

                {children}

              </div>
            </main>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

export default CustomerDashboardLayout;