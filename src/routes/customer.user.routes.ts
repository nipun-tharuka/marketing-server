import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {
 changePasswordController,
    customerSignupController,
    customerUserGetController, updateProfileController
} from "../controllers/user.controller";
import {SETTINGS} from "../constants/commons.settings";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const customerUserRouter = Router();

customerUserRouter.post("/signup", customerSignupController);
customerUserRouter.get("/user", shield.auth(null, SETTINGS.USERS.CUSTOMER), customerUserGetController);
customerUserRouter.put("/profile", shield.auth(null, SETTINGS.USERS.CUSTOMER), updateProfileController);
customerUserRouter.put("/change-password", shield.auth(null, SETTINGS.USERS.CUSTOMER), changePasswordController);
