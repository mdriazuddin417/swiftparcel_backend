import z from "zod";
import { IsActive } from "./deliveryPerson.interface";

export const createDeliveryPersonZodSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name must be string" })
    .min(2, { message: "Name must be at least 2 characters long." })
    .max(50, { message: "Name cannot exceed 50 characters." }),

  location: z
    .string({ invalid_type_error: "Location must be string" })
    .min(2, { message: "Location must be at least 2 characters long." })
    .max(100, { message: "Location cannot exceed 100 characters." }),

  status: z.enum(Object.values(IsActive) as [string]),
  
  phone: z
    .string({ invalid_type_error: "Phone Number must be string" })
    .regex(/^(?:\+8801\d{9}|01\d{9})$/, {
      message:
        "Phone number must be valid for Bangladesh. Format: +8801XXXXXXXXX or 01XXXXXXXXX",
    })
    .optional(),

  email: z
    .string({ invalid_type_error: "Email must be string" })
    .email({ message: "Invalid email format." })
    .optional(),
  assignedParcels: z
    .number({ invalid_type_error: "Assigned parcels must be a number" })
    .int()
    .nonnegative()
    .optional(),

  totalDeliveries: z
    .number({ invalid_type_error: "Total deliveries must be a number" })
    .int()
    .nonnegative()
    .optional(),

  rating: z
    .number({ invalid_type_error: "Rating must be a number" })
    .min(0)
    .max(5)
    .optional(),
});

export const updateDeliveryPersonZodSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name must be string" })
    .min(2, { message: "Name must be at least 2 characters long." })
    .max(50, { message: "Name cannot exceed 50 characters." })
    .optional(),

  location: z
    .string({ invalid_type_error: "Location must be string" })
    .max(100, { message: "Location cannot exceed 100 characters." })
    .optional(),

  status: z.enum(Object.values(IsActive) as [string]).optional(),

  phone: z
    .string({ invalid_type_error: "Phone Number must be string" })
    .regex(/^(?:\+8801\d{9}|01\d{9})$/, {
      message:
        "Phone number must be valid for Bangladesh. Format: +8801XXXXXXXXX or 01XXXXXXXXX",
    })
    .optional(),

  email: z
    .string({ invalid_type_error: "Email must be string" })
    .email({ message: "Invalid email format." })
    .optional(),

  assignedParcels: z
    .number({ invalid_type_error: "Assigned parcels must be a number" })
    .int()
    .nonnegative()
    .optional(),

  totalDeliveries: z
    .number({ invalid_type_error: "Total deliveries must be a number" })
    .int()
    .nonnegative()
    .optional(),

  rating: z
    .number({ invalid_type_error: "Rating must be a number" })
    .min(0)
    .max(5)
    .optional(),

  isDeleted: z
    .boolean({ invalid_type_error: "isDeleted must be true or false" })
    .optional(),

  isVerified: z
    .boolean({ invalid_type_error: "isVerified must be true or false" })
    .optional(),

  address: z
    .string({ invalid_type_error: "Address must be string" })
    .max(200, { message: "Address cannot exceed 200 characters." })
    .optional(),
});
