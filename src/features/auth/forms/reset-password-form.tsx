"use client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { resetPasswordAction } from "@/features/auth/actions/actions";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import Link from "next/link"


const formSchema = z.object({
  password: z.string(),
  confirmPassword: z.string()
})

function onSubmit(values: z.infer<typeof formSchema>) {
  // Do something with the form values.
  // ✅ This will be type-safe and validated.
  // console.log(values)
  const formData = new FormData();
  formData.append("password", values.password);
  formData.append("confirmPassword", values.confirmPassword);
  resetPasswordAction(formData)
}


export function ResetPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {


  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        password: "",
        confirmPassword: ""
      },
    })

  return (
    <div className={cn("flex flex-col gap-6 w-full gap-2 text-foreground [&>input]:mb-6 max-w-96 mx-auto", className)} {...props}>
      <Card>
        <CardHeader >
          <CardTitle className="text-2xl font-medium">Reset password</CardTitle>
          <CardDescription >
            Please enter your new password below.
          </CardDescription>
        </CardHeader>
        <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="New password" required {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}/>
              </div>
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="New password" required {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}/>
              </div>
             
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                Reset Password
                </Button>
              </div>
            </div>
          </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}



