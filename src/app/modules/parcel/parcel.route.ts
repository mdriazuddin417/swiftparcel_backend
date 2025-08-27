import express from "express";

import { checkAuth } from "../../middlewares/checkAuth";
import { validateRequest } from "../../middlewares/validateRequest";
import { Role } from "../user/user.interface";
import { ParcelController } from "./parcel.controller";
import { zParcelCreateSchema, zParcelStatusUpdate } from "./parcel.validation";


const router = express.Router();

// api/v1/parcel
router.post("/",
    checkAuth(...Object.values(Role)),
    validateRequest(zParcelCreateSchema),
    ParcelController.createParcel
);

// api/v1/parcel
router.get("/",
  checkAuth(...Object.values(Role)),
    ParcelController.getAllParcels
);

// api/v1/parcel/my-parcels
router.get("/my-parcels",
    checkAuth(...Object.values(Role)),
    ParcelController.getUserParcels
);

// api/v1/parcel/:parcelId
router.get("/:parcelId",
    checkAuth(...Object.values(Role)),
    ParcelController.getSingleParcel
);
// api/v1/parcel/:parcelId
router.delete("/:parcelId",
    checkAuth(...Object.values(Role)),
    ParcelController.deleteSingleParcel
);

// api/v1/parcel/:parcelId
router.put("/:parcelId",
    checkAuth(...Object.values(Role)),
    validateRequest(zParcelStatusUpdate),
    ParcelController.updateParcel
);

// api/v1/parcel/track
router.post("/track",
    ParcelController.trackParcel
);

export const ParcelRoutes = router;
