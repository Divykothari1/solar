import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().email("Please enter a valid email address."),
  propertyType: z.enum(["residential", "commercial", "industrial"]),
  monthlyBill: z
    .number()
    .min(1000, "Monthly bill should be at least ₹1,000.")
    .max(5000000, "Please enter a valid monthly bill amount."),
  city: z.string().min(2, "Please select or enter your city."),
});

export type LeadFormSchemaType = z.infer<typeof leadFormSchema>;