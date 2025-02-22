import { forgotPasswordAction } from "@/features/auth/actions/actions";
import { ForgotPasswordForm } from "@/features/auth/forms/forgot-password-form";
import { FormMessage, Message } from "@/components/form-message";
// import { SubmitButton } from "@/components/submit-button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
import Link from "next/link";

export default async function ForgotPassword(props: {
  searchParams: Promise<Message>;
}) {
  const searchParams = await props.searchParams;
  return (
    <><div className="flex flex-col [&>input]:mb-3 mx-auto">
    <FormMessage message={searchParams} />
    <ForgotPasswordForm />
    </div>
    </>
  );
}
