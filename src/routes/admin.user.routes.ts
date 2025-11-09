import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {SETTINGS} from "../constants/commons.settings";
import {
    adminUserGetController,
    changePasswordController,
    updateProfileController
} from "../controllers/user.controller";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const adminUserRouter = Router();

adminUserRouter.get("/user", shield.auth(null, SETTINGS.USERS.ADMIN), adminUserGetController);
adminUserRouter.put("/profile", shield.auth(null, SETTINGS.USERS.ADMIN), updateProfileController);
adminUserRouter.put("/change-password", shield.auth(null, SETTINGS.USERS.ADMIN), changePasswordController);
