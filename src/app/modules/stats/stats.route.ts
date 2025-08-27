import express from "express";

import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interface";
import { StatsController } from "./stats.controller";


const router = express.Router();


// api/v1/admin/stats
router.get("/stats",checkAuth(Role.ADMIN, Role.SUPER_ADMIN), StatsController.getAdminStats);


export const StatsRoutes = router;
