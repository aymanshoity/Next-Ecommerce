
import { ForgotPasswordForm } from "@/features/auth/forms/forgot-password-form";
import { FormMessage, Message } from "@/components/form-message";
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
