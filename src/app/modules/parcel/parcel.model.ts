import mongoose, { Model, Schema } from "mongoose";
import { IParcel, IStatusLog } from "./parcel.interface";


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


function generateTrackingId(): string {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
    d.getDate()
  ).padStart(2, '0')}`;
  const rand = Math.floor(Math.random() * 900000 + 100000).toString();
  return `TRK-${date}-${rand}`;
}

const statusLogSchema = new Schema<IStatusLog>(
  {
    status: { type: String, enum: Object.values(IParcelStatus), required: true },
    note: { type: String },
    location: { type: String },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    timestamp: { type: Date, default: Date.now, required: true },
  },
  { timestamps: true }
);

const parcelSchema = new Schema<IParcel>(
  {
    trackingId: { type: String, required: true, unique: true, index: true },
    parcelType: { type: String, required: true },
    weight: { type: Number },
    dimensions: {
      length: { type: Number },
      width: { type: Number },
      height: { type: Number },
    },
    fee: { type: Number, default: 0 },
    sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      address: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        zip: { type: String, required: true },
      },
    },
    pickupAddress: {
      street: { type: String, },
      city: { type: String, },
      state: { type: String, },
      zip: { type: String, },
    },

    cost: { type: Number, default: 0 },
    
    status: {
      type: String,
      enum: Object.values(IParcelStatus),
      default: IParcelStatus.PENDING,
    },
    statusHistory: { type: [statusLogSchema], default: [] },
    estimatedDelivery: { type: Date },
    deliveryManId: { type: Schema.Types.ObjectId, ref: 'DeliveryPerson' },
  },
  { timestamps: true }
);

// Ensure tracking ID
parcelSchema.pre('validate', function (next) {
  const p = this as unknown as IParcel;
  if (!p.trackingId) p.trackingId = generateTrackingId();
  next();
});



export const Parcel: Model<IParcel> = mongoose.model<IParcel>('Parcel', parcelSchema);