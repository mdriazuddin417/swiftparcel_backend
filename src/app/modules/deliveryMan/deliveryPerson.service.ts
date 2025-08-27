import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import AppError from "../../errorHelpers/AppError";

import { Role } from "../user/user.interface";
import { IDeliveryPerson } from "./deliveryPerson.interface";
import { DeliveryPerson } from "./deliveryPerson.model";


const createDeliveryPerson = async (payload: Partial<IDeliveryPerson>) => {
    const { email, ...rest } = payload;

    const isUserExist = await DeliveryPerson.findOne({ email })

    if (isUserExist) {
        throw new AppError(httpStatus.BAD_REQUEST, "Delivery Man Already Exist")
    }

    const user = await DeliveryPerson.create({
        email,
        ...rest
    })

    return user

}

const updateDeliveryPerson = async (userId: string, payload: Partial<IDeliveryPerson>, decodedToken: JwtPayload) => {

    if (decodedToken.role === Role.RECEIVER || decodedToken.role === Role.SENDER) {
        if (userId !== decodedToken.userId) {
            throw new AppError(401, "You are not authorized")
        }
    }

    const ifUserExist = await DeliveryPerson.findById(userId);

    if (!ifUserExist) {
        throw new AppError(httpStatus.NOT_FOUND, "Delivery Man Not Found")
    }

    const newUpdatedUser = await DeliveryPerson.findByIdAndUpdate(userId, payload, { new: true, runValidators: true })

    return newUpdatedUser

}

const getAllDeliveryPerson = async () => {
     const result = await DeliveryPerson.aggregate([
    {
      $lookup: {
        from: "parcels",              // collection name of Parcel
        localField: "_id",
        foreignField: "deliveryManId",
        as: "parcels",
      },
    },
    {
      $addFields: {
        assignedParcels: { $size: "$parcels" },
      },
    },
    {
      $project: {
        parcels: 0, // hide full parcels array, keep only count
      },
    },
  ]);

  return result;
};
const getSingleDeliveryPerson = async (id: string) => {
    const user = await DeliveryPerson.findById(id);
    return user
};
const deleteDeliveryPerson = async (id: string) => {
    const deliveryMan = await DeliveryPerson.findById(id);
    if (!deliveryMan) {
        throw new AppError(httpStatus.NOT_FOUND, "Delivery Man Not Found");
    }
    await deliveryMan.deleteOne();
    return null;
};

export const DeliveryPersonServices = {
    createDeliveryPerson,
    getAllDeliveryPerson,
    getSingleDeliveryPerson,
    updateDeliveryPerson,
    deleteDeliveryPerson
}