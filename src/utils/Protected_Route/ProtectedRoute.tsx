"use client";

import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = useSelector((state: any) => state.user.is_authenticated);
  const router = useRouter();

  useEffect(() => {
    if (user === false || typeof user === 'undefined') {
      router.push('/sign-in');
    }
  }, [user, router]);

  if (user === false || typeof user === 'undefined') {
    return null; // Return nothing while redirecting
  }

  return <>{children}</>;
}

export default ProtectedRoute;
