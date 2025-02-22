import { FormMessage, Message } from "@/components/form-message";
import { ResetPasswordForm } from "@/features/auth/forms/reset-password-form";

export default async function ResetPassword(props: {
  searchParams: Promise<Message>;
}) {
  const searchParams = await props.searchParams;
  return (
    <div className="flex flex-col [&>input]:mb-3 mx-auto">
      <FormMessage message={searchParams} />
      <ResetPasswordForm />
    </div>
  );
}
