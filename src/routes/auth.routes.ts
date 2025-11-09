import { Router } from "express";
import * as path from "path";

import { Shield } from "../middleware/auth/shield";
import {loginController, logoutController, refreshTokenController} from "../controllers/auth.controller";

const publicKey = path.join(__dirname, "../../config/public.pem");
const shield = new Shield(publicKey);

export const AuthRouter = Router();

AuthRouter.post("/login", loginController);
AuthRouter.post("/refresh-token", refreshTokenController);
AuthRouter.get("/logout", shield.auth(null, null), logoutController);
