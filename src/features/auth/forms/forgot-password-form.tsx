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
import { forgotPasswordAction } from "@/features/auth/actions/actions";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import Link from "next/link"


const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
})

function onSubmit(values: z.infer<typeof formSchema>) {
  // Do something with the form values.
  // ✅ This will be type-safe and validated.
  // console.log(values)
  const formData = new FormData();
  formData.append("email", values.email);
  forgotPasswordAction(formData)
}


export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {


  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        email: "",
      },
    })

  return (
    <div className={cn("flex flex-col gap-6 w-full gap-2 text-foreground [&>input]:mb-6 max-w-96 mx-auto", className)} {...props}>
      <Card>
        <CardHeader >
          <CardTitle className="text-2xl font-medium">Reset Password</CardTitle>
          <CardDescription >
            Already have an account?{" "}
            <Link className="text-primary underline" href="/sign-in">
              Sign in
            </Link>
          </CardDescription>
        </CardHeader>
        <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input required {...field} />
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


