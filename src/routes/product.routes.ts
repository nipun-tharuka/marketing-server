import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {SETTINGS} from "../constants/commons.settings";
import {
    adminCreateProductController, createViewedListItemController,
    getPagedProductByAdminController,
    getPagedProductByCustomerController
} from "../controllers/product.controller";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const productRouter = Router();

productRouter.post("/create", shield.auth(null, SETTINGS.USERS.ADMIN), adminCreateProductController);
productRouter.post("/get-page", shield.auth(null, SETTINGS.USERS.ADMIN), getPagedProductByAdminController);

// Customer
productRouter.post("/get-adds", shield.auth(null, SETTINGS.USERS.CUSTOMER), getPagedProductByCustomerController);
productRouter.post("/click", shield.auth(null, SETTINGS.USERS.CUSTOMER), createViewedListItemController);
