
import Link from "next/link";
import { SignInForm } from "@/components/forms/sign-in-form";
import { FormMessage, Message } from "@/components/forms/form-message";


export default async function Login(
  props: { searchParams: Promise<Message> }
) {
  const searchParams = await props.searchParams;

  return (
    <div className="flex flex-col [&>input]:mb-3 mx-auto">
      <FormMessage message={searchParams} /> 
      <SignInForm />
    </div>
  )
}