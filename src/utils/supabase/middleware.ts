import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
// import { jwtDecode } from "jwt-decode";

export const updateSession = async (request: NextRequest) => {
  // This `try/catch` block is only here for the interactive tutorial.
  // Feel free to remove once you have Supabase connected.
  try {
    // Create an unmodified response
    let response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value),
            );
            response = NextResponse.next({
              request,
            });
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options),
            );
          },
        },
      },
    );

    // This will refresh session if expired - required for Server Components
    // https://supabase.com/docs/guides/auth/server-side/nextjs
    const user = await supabase.auth.getUser();

    
    // protected consumer routes
    if (request.nextUrl.pathname.startsWith("/my-account") && user.error) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    // protected admin routes
    if (request.nextUrl.pathname.startsWith("/admin") && (user.error || user.data.user.user_metadata.role != "admin")) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    // Already logged in valid users
    if (request.nextUrl.pathname === "/sign-in" && !user.error) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return response;
  } catch (e) {
    // If you are here, a Supabase client could not be created!
    // This is likely because you have not set up environment variables.
    // Check out http://localhost:3000 for Next Steps.
    console.log(e)
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  }
};
