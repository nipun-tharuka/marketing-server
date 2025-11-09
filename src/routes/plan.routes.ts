import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {customerSignupController, customerUserGetController} from "../controllers/user.controller";
import {SETTINGS} from "../constants/commons.settings";
import {
    createPurchasedPlanController,
    getOptionsPlansByAdminController,
    getPagedPlansController
} from "../controllers/plan.controller";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const planRouter = Router();

// Admin route
planRouter.get("/get-options", shield.auth(null, SETTINGS.USERS.ADMIN), getOptionsPlansByAdminController);

// Customer route
planRouter.post("/get-page", shield.auth(null, SETTINGS.USERS.CUSTOMER), getPagedPlansController);
planRouter.post("/purchase", shield.auth(null, SETTINGS.USERS.CUSTOMER), createPurchasedPlanController);
