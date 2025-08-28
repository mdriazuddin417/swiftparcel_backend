import { Request, Response } from "express";
// import catchAsync from "../utils/catchAsync";
import { JwtPayload } from "jsonwebtoken";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { ParcelService } from "./parcel.service";


const createParcel = catchAsync(async (req: Request, res: Response) => {
    const decodeToken = req.user as JwtPayload
    const parcel = await ParcelService.createParcel(req.body, decodeToken.userId);
    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Parcel created successfully",
        data: parcel,
    });
});

const getUserParcels = catchAsync(
    async (req: Request, res: Response) => {
        const { sender, receiverEmail } = req.query;
        const parcels = await ParcelService.getUserParcels(sender as string, receiverEmail as string);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Parcels retrieved successfully",
            data: parcels,
        });
    }
);
const getSingleParcel = catchAsync(
    async (req: Request, res: Response) => {
        const parcel = await ParcelService.getParcelById(req.params.parcelId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Parcel retrieved successfully",
            data: parcel,
        });
    }
);
const deleteSingleParcel = catchAsync(
    async (req: Request, res: Response) => {
        await ParcelService.deleteParcelById(req.params.parcelId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Parcel deleted successfully",
            data: null,
        });
    }
);
const trackParcel = catchAsync(
    async (req: Request, res: Response) => {
        const trackingInfo = await ParcelService.trackParcel(req.body.trackingId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Parcel tracking information retrieved successfully",
            data: trackingInfo,
        });
    }
);

const getAllParcels = catchAsync(
    async (req: Request, res: Response) => {
         
        const parcels = await ParcelService.getAllParcels();
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Parcels retrieved successfully",
            data: parcels,
            // meta: {},
        });
    }
);

const updateParcel = catchAsync(
    async (req: Request, res: Response) => {
        const updated = await ParcelService.updateParcel(req.params.parcelId, req.body);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Parcel Status Updated Successfully",
            data: updated,
        });
    }
);


export const ParcelController = {
    createParcel,
    getAllParcels,
    getSingleParcel,
    getUserParcels,
    updateParcel,
    deleteSingleParcel,
    trackParcel
}