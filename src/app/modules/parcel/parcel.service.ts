
import httpStatus from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { Role } from "../user/user.interface";
import { User } from "../user/user.model";
import { IParcel } from "./parcel.interface";
import { Parcel } from "./parcel.model";


const createParcel = async (payload: Partial<IParcel>, userId: string) => {

    const user = await User.findById(userId);
    if (user?.role == Role.RECEIVER) {
        throw new AppError(httpStatus.UNAUTHORIZED, "Unauthorized to create a parcel.")
    }
    if (!user?.email || !user.name) {
        throw new AppError(httpStatus.BAD_REQUEST, "Please Update Your Profile to create a parcel.")
    }
    const newParcel = await Parcel.create({ ...payload });
    return newParcel;
};

const getUserParcels = async (sender: string, receiverEmail: string) => {

    let query;
    if(sender){
        query = {sender:sender}
    }

    if(receiverEmail){
        query = { "receiver.email": receiverEmail }
    }

    const parcels = await Parcel.find(query as Record<string, string>).populate("sender", "name email phone");
    return parcels;
}
const getParcelById = async (parcelId: string) => {
    const parcel = await Parcel.findById(parcelId);
    if (!parcel) {
        throw new AppError(httpStatus.NOT_FOUND, "Parcel not found");
    }
    return parcel;
};
const trackParcel = async (trackingId: string) => {
    const parcel = await Parcel.findOne({ trackingId });
    if (!parcel) {
        throw new AppError(httpStatus.NOT_FOUND, "Parcel not found");
    }
    return parcel;
};

const updateParcel = async (parcelId: string, payload: Partial<IParcel>) => {
    const parcel = await Parcel.findById(parcelId);
    if (!parcel) {
        throw new AppError(httpStatus.NOT_FOUND, "Parcel not found");
    }

    const updatedParcel = await Parcel.findByIdAndUpdate(
        parcelId,
        { $set: payload },
        { new: true, runValidators: true }
    );
    return updatedParcel;
};

const getAllParcels = async () => {
    const parcels = await Parcel.find().populate("sender", "name email");
    return parcels;
};

const deleteParcelById = async (parcelId: string) => {
    const parcel = await Parcel.findById(parcelId);
    if (!parcel) {
        throw new AppError(httpStatus.NOT_FOUND, "Parcel not found");
    }
    await parcel.deleteOne();
    return null
};

export const ParcelService = {
    createParcel,
    getUserParcels,
    getParcelById,
    updateParcel,
    getAllParcels,
    deleteParcelById,
    trackParcel
};
