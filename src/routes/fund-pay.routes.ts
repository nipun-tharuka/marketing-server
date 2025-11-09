import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {customerSignupController, customerUserGetController} from "../controllers/user.controller";
import {SETTINGS} from "../constants/commons.settings";
import {getPagedPlansController} from "../controllers/plan.controller";
import {
    adminCreateProductController,
    getPagedProductByAdminController,
    getPagedProductByCustomerController
} from "../controllers/product.controller";
import {getPagedReferralByCustomerController} from "../controllers/referral.controller";
import {createFundDepositController} from "../controllers/fund-collect.controller";
import {createFundPayRepo} from "../data-access/fund-pay.repo";
import {createFundPayController, getPagedFundPayByCustomerController} from "../controllers/fund-pay.controller";
import {referralRouter} from "./referral.routes";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const fundPayRouter = Router();

// Customer
fundPayRouter.post("/create", shield.auth(null, SETTINGS.USERS.CUSTOMER), createFundPayController);
fundPayRouter.post("/get-paged", shield.auth(null, SETTINGS.USERS.CUSTOMER), getPagedFundPayByCustomerController);
