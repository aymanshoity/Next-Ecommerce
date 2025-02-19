import { signUpAction } from "@/features/auth/actions/actions";
import { FormMessage, Message } from "@/components/form-message";
import { SignUpForm } from "@/features/auth/forms/sign-up-form";
import { Suspense } from "react";


export default async function Signup(
  props: {
  searchParams: Promise<Message>;
}
) {
  const searchParams = await props.searchParams;
  if ("message" in searchParams) {
    return (
      <div className="w-full flex-1 flex items-center h-screen sm:max-w-md justify-center gap-2 p-4">
          <FormMessage message={searchParams} />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col [&>input]:mb-3 mx-auto">
          <Suspense fallback={<p>Loading ...</p>}>
            <FormMessage message={searchParams} />
          </Suspense>
          <SignUpForm />
         
      </div>
    </>
  );
}
