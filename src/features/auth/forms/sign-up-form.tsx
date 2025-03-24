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
// import { Label } from "@/components/ui/label"
import { signUpAction } from "@/features/auth/actions/actions";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from 'react-hook-form';
import Link from "next/link"


const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
  password: z.string().min(8, {
    message: "Minimum 8 characters."
  }),
})

function onSubmit(values: z.infer<typeof formSchema>) {
  // Do something with the form values.
  // ✅ This will be type-safe and validated.
  // console.log(values)
  const formData = new FormData();
  formData.append("email", values.email);
  formData.append("password", values.password);
  signUpAction(formData)
}


export function SignUpForm({
  className,
  ...props
}: React.ComponentProps<"div">) {


  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        email: "",
        password: "",
      },
    })

  return (
    <div className={cn("flex flex-col gap-6 w-full max-w-96", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-medium">Sign up</CardTitle>
          <CardDescription>Fill in the details below to create your account.</CardDescription>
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
                        <Input placeholder="you@example.com" required {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}/>
              </div>
              <div className="grid gap-3">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem >
                        <FormLabel className="flex items-center">Password </FormLabel>
                        <FormControl>
                          <Input type="password" required {...field} />
                        </FormControl>
                        <FormDescription>
                        Minimum 8 characters.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">Sign up</Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link className="underline underline-offset-4" href="/sign-in">
                  Sign in
              </Link>
            </div>
          </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
