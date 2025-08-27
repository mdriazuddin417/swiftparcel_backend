import { model, Schema } from "mongoose";
import { IDeliveryPerson, IsActive } from "./deliveryPerson.interface";

// DeliveryPerson Schema
const deliveryPersonSchema = new Schema<IDeliveryPerson>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    status: {
      type: String,
      enum: Object.values(IsActive), // AVAILABLE | BUSY | OFFLINE
      default: IsActive.OFFLINE,
    },
    phone: {
      type: String,
      trim: true,
      match: [
        /^(?:\+8801\d{9}|01\d{9})$/,
        "Phone number must be valid for Bangladesh. Format: +8801XXXXXXXXX or 01XXXXXXXXX",
      ],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true, // allows multiple null values
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    assignedParcels: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalDeliveries: {
      type: Number,
      default: 0,
      min: 0,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Index for faster search by phone/email
// deliveryPersonSchema.index({ phone: 1, email: 1 });

export const DeliveryPerson = model<IDeliveryPerson>(
  "DeliveryPerson",
  deliveryPersonSchema
);
