import mongoose from "mongoose";



export enum IParcelStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  PICKED_UP = 'PICKED_UP',
  DISPATCHED = 'DISPATCHED',
  PICKED = 'PICKED',
  IN_TRANSIT = 'IN_TRANSIT',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  RETURNED = 'RETURNED',
  HELD = 'HELD',
  BLOCKED = 'BLOCKED',
}
export interface IStatusLog {
  status: IParcelStatus | string;
  note?: string;
  location?: string;
  updatedBy?: mongoose.Types.ObjectId; // user/admin who updated
  timestamp: Date;
}

export interface IParcel {
  _id: mongoose.Types.ObjectId;
  trackingId: string;
  // Sender (ref + details)
  sender: mongoose.Types.ObjectId; // ref User

  // Receiver
  receiver: {
    name: string;
    email?: string;
    phone?: string;
    address: {
      street: string;
      city: string;
      state: string;
      zip: string;
    };
  };

  // Parcel details
  parcelType: string; // e.g., "document" | "parcel" | etc.
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  value?: number; // declared value of parcel

  // Delivery info
  deliveryType?: "standard" | "express" | "same-day";
  deliveryManId?: mongoose.Types.ObjectId; // ref DeliveryPerson
  pickupAddress?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };
  dropoffAddress?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
  };

  // Status
  status: string;
  statusHistory?: IStatusLog[]; // duplicate for frontend mapping
  note?: string;

  // Cost & Fees
  fee: number; // backend fee calculation
  cost: number; // final cost to user

  // Dates
  estimatedDelivery?: Date; // estimated
  actualDelivery?: Date; // delivered date
  createdAt?: Date;
  updatedAt?: Date;

  isBlocked?: boolean;
  isCanceled?: boolean;
}
