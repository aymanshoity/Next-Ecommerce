import { z } from 'zod';

//    

export const billingSchema = z.object({
   coupon: z.string().optional(),
   name: z.string()
      .min(1, { message: 'Please provide your name  here' })
      .max(50, "Name too long")
      .regex(/^[\p{L} '-]+$/u, "Invalid name"),
   email: z.string()
      .email('Invalid email address'),
   contactNumber: z.string({ invalid_type_error: "Contact number must be a number" })
      .min(8, { message: 'Contact number should be at least 8 digits ' })
      .max(15, { message: 'Contact number should be at least 15 digits' }),
   billingAddress: z.string()
      .min(5, { message: 'Address is too short' })
      .max(100, { message: 'Address is too long' })
      .regex(/^[A-Za-z0-9\s.,#\/\-]+$/, "Invalid signs in address"),
   billingCountry: z.string().min(1, { message: 'Please provide your country  here' }),
   billingState: z.string().min(1, { message: 'Please provide your state  here' }),
   billingCity: z.string().min(1, { message: 'Please provide your city  here' }),
   billingPostalCode: z.string()
      .min(3)
      .max(10)
      .regex(/^[A-Za-z0-9\- ]+$/, "Invalid postal code"),
   billingPhone: z.string({ invalid_type_error: "Billing number must be a number" })
      .min(8, { message: 'Billing number should be at least 8 digits ' })
      .max(15, { message: 'Billing number should be at least 15 digits' }),
   shippingAddress: z.string()
      .min(5, { message: 'Address is too short' })
      .max(100, { message: 'Address is too long' })
      .regex(/^[A-Za-z0-9\s.,#\/\-]+$/, "Invalid signs in address"),
   shippingCountry: z.string().min(1, { message: 'it is required' }),
   shippingState: z.string().min(1, { message: 'it is required' }),
   shippingCity: z.string().min(1, { message: 'it is required' }),
   shippingPostalCode: z.string()
      .min(3)
      .max(10)
      .regex(/^[A-Za-z0-9\- ]+$/, "Invalid postal code"),
   shippingPhone: z.string({ invalid_type_error: "Shipping number must be a number" })
      .min(8, { message: 'Shipping number should be at least 8 digits ' })
      .max(15, { message: 'Shipping number should be at least 15 digits' }),
   // shippingMethod: z.union([
   //    z.literal(1),
   //    z.literal(2),
   //    z.literal(3)]),
   shippingMethod: z.string()
      .min(1, { message: 'Please select your shipping method  here' })
      .max(100, "shipping method  too long"),
   paymentMethod: z.string()
      .min(1, { message: 'Please select your payment method  here' })
      .max(100, "payment method too long"),
   // paymentMethod: z.union([
   //    z.literal(1),
   //    z.literal(2),])
   //    .refine(val => val === 1 || val === 2, { message: "Please select a payment method", }),
   terms: z.boolean().refine(val => val === true, {
      message: "You must accept the terms and conditions",
   }),
   // cartItems: z.array(
   //    z.object({
   //       id: z.number(),
   //       title: z.string(),
   //       slug: z.string(),
   //       description: z.string(),
   //       brand: z.string().nullable(),
   //       brand_id: z.number().nullable(),
   //       // category: categorySchema,
   //       category_id: z.number(),
   //       images: z.array(z.string()), // or array of objects if more complex
   //       purchase_price: z.number(),
   //       selling_price: z.number(),
   //       discount: z.number(),
   //       createdAt: z.string(), // or z.coerce.date() if parsing to Date
   //       updatedAt: z.string(),
   //       // variations: z.array(variationSchema)
   //    })
   // ).min(1, { message: "At least one item is required" })
})

export type BillingData = z.infer<typeof billingSchema>