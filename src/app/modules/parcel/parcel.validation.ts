import { z } from "zod";


export const zParcelCreateSchema = z.object({
  weight: z.number().positive().optional(),
  sender: z.string(),
  receiver: z.object({
    name: z.string().min(2),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.object({
      city: z.string().optional(),
      state: z.string().optional(),
      street: z.string().optional(),
      zip: z.string().optional()
    })
  }),
  parcelType: z.string().optional(),
  deliveryType: z.string().optional(),
  estimatedDelivery: z.string().optional().transform((s) => (s ? new Date(s) : undefined)),
  deliveryManId: z.string().optional(),
  statusHistory: z.array(z.object({ status: z.string().optional(), timestamp: z.string().optional(), updatedBy: z.string().optional(), location: z.string().optional() })).optional(),
  pickupAddress: z.object({
    city: z.string().optional(),
    state: z.string().optional(),
    street: z.string().optional(),
    zip: z.string().optional()
  }).optional()
});

export const zParcelStatusUpdate = z.object({
  status: z.enum([
    'PENDING',
    'APPROVED',
    'DISPATCHED',
    'PICKED',
    'IN_TRANSIT',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'CANCELLED',
    'RETURNED',
    'HELD',
    'BLOCKED',
    "PICKED_UP"
  ]).optional(),
  deliveryManId: z.string().optional(),
  note: z.string().optional(),
  location: z.string().optional(),
  statusHistory: z.array(z.object({ status: z.string().optional(), timestamp: z.union([z.string(), z.date()]).optional(), updatedBy: z.string().optional(), location: z.string().optional(), })).optional(),
});

export const zParcelCancel = z.object({ reason: z.string().optional() });