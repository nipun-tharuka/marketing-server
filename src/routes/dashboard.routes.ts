import path from "path";
import {Shield} from "../middleware/auth/shield";
import {SETTINGS} from "../constants/commons.settings";
import {Router} from "express";
import {
    getBalanceAmountController,
    getDepositAmountController,
    getIncomeAmountController, getWithdrawAmountController
} from "../controllers/dashboard.controller";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const dashboardRouter = Router();

// Customer
dashboardRouter.get("/balance", shield.auth(null, SETTINGS.USERS.CUSTOMER), getBalanceAmountController);
dashboardRouter.get("/income", shield.auth(null, SETTINGS.USERS.CUSTOMER), getIncomeAmountController);
dashboardRouter.get("/withdraw", shield.auth(null, SETTINGS.USERS.CUSTOMER), getWithdrawAmountController);
dashboardRouter.get("/deposit", shield.auth(null, SETTINGS.USERS.CUSTOMER), getDepositAmountController);
