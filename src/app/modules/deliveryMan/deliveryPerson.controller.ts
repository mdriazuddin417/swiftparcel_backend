/* eslint-disable @typescript-eslint/no-unused-vars */


import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { DeliveryPersonServices } from "./deliveryPerson.service";


const createDeliveryPerson = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const user = await DeliveryPersonServices.createDeliveryPerson(req.body)

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "Delivery Man Created Successfully",
        data: user,
    })
})

const updateDeliveryPerson = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.params.id;
    const verifiedToken = req.user;

    const payload = req.body;
    const user = await DeliveryPersonServices.updateDeliveryPerson(userId, payload, verifiedToken as JwtPayload)

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.OK,
        message: "Delivery Man Updated Successfully",
        data: user,
    })
})

const getAllDeliveryPerson = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const result = await DeliveryPersonServices.getAllDeliveryPerson();
    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "All Delivery Man Retrieved Successfully",
        data: result
    })
})

const getSingleDeliveryPerson = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const result = await DeliveryPersonServices.getSingleDeliveryPerson(id);
    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "Delivery Man Retrieved Successfully",
        data: result
    })
})
const deleteDeliveryPerson = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const result = await DeliveryPersonServices.deleteDeliveryPerson(id);
    sendResponse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "Delivery Man Deleted Successfully",
        data: result
    })
})

// function => try-catch catch => req-res function

export const DeliveryPersonControllers = {
    createDeliveryPerson,
    getAllDeliveryPerson,
    getSingleDeliveryPerson,
    updateDeliveryPerson,
    deleteDeliveryPerson
}
