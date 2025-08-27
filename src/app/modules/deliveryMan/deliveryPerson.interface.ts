

export enum IsActive {
    AVAILABLE = "AVAILABLE",
    BUSY = "BUSY",
    OFFLINE = "OFFLINE"
}

export interface IDeliveryPerson {
  id: string
  name: string
  location: string
  status: IsActive
  phone?: string
  email?: string
  assignedParcels?: number
  totalDeliveries?: number
  rating?: number
}