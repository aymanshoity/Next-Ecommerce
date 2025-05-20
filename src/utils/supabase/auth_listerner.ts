"use client";
import { createClient } from '@supabase/supabase-js';
import Cookies from 'js-cookie';
const supabase = createClient(
   process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

supabase.auth.onAuthStateChange((event, session) => {
  console.log('Auth event:', event);
  console.log('Session:', session);

  if (event === 'SIGNED_IN' && session) {
    Cookies.set('sb-access-token', session.access_token, { expires: 7 });
        console.log('Token stored in cookies');
  } else if (event === 'SIGNED_OUT' && session) {
     Cookies.remove('sb-access-token');
        console.log('Token removed from cookies');
  }
});
