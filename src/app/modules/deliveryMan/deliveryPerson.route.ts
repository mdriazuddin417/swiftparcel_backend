import { Router } from "express";
import { checkAuth } from "../../middlewares/checkAuth";
import { validateRequest } from "../../middlewares/validateRequest";

import { DeliveryPersonControllers } from "./deliveryPerson.controller";

import { Role } from "../user/user.interface";
import { createDeliveryPersonZodSchema, updateDeliveryPersonZodSchema } from "./deliveryPerson.validation";

const router = Router()



router.post("/", checkAuth(Role.ADMIN, Role.SUPER_ADMIN), validateRequest(createDeliveryPersonZodSchema), DeliveryPersonControllers.createDeliveryPerson)
router.get("/", checkAuth(Role.ADMIN, Role.SUPER_ADMIN), DeliveryPersonControllers.getAllDeliveryPerson)
router.get("/:id", checkAuth(Role.ADMIN, Role.SUPER_ADMIN), DeliveryPersonControllers.getSingleDeliveryPerson)
router.delete("/:id", checkAuth(Role.ADMIN, Role.SUPER_ADMIN), DeliveryPersonControllers.deleteDeliveryPerson)
router.patch("/:id", validateRequest(updateDeliveryPersonZodSchema), checkAuth(Role.ADMIN, Role.SUPER_ADMIN), DeliveryPersonControllers.updateDeliveryPerson)

export const DeliveryPersonRoutes = router