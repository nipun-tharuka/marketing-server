import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {customerSignupController, customerUserGetController} from "../controllers/user.controller";
import {SETTINGS} from "../constants/commons.settings";
import {getOptionsPlansByAdminController, getPagedPlansController} from "../controllers/plan.controller";
import {findAllNotificationController} from "../controllers/notification.controller";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const notificationRouter = Router();

notificationRouter.get("/get-all", shield.auth(), findAllNotificationController);
