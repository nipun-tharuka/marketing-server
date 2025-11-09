
import { log } from "../util/logger";
import {validateRefreshTokenReq} from "../services/token.service";
import {SETTINGS} from "../constants/commons.settings";
import {logoutService, signInService} from "../services/user.service";

export const loginController = async (req: any, res: any) => {
    log.info("login started");
    if (!req.body.username) {
        log.error("Username not found");
        return res.status(400).send({ message: "Username not found", bodyUsernameCheck: true });
    }
    try {
        const data = await signInService(req.body.username, req.body.password)
        res.send(data);
    } catch (e) {
        log.error(e);
        res.status(403).send(e);
    }
};

export const refreshTokenController = async (req: any, res: any) => {
    log.info("User token refresh started");
    const rToken = req.body.refreshToken;
    if (!rToken) {
        log.error("Refresh token not found");
        return res
            .status(402)
            .send({ code: 1000, message: "Refresh token not found" });
    } else {
        try {
            const data = await validateRefreshTokenReq(true, rToken)
            res.send(data);
        } catch (e) {
            log.error(e);
            res.status(403).send(e);
        }
    }
};

export const logoutController = async (req: any, res: any) => {
    log.info("Login out");
    try {
        await logoutService(req.user.userId);
        log.info("Logout Successful");
        return res.status(200).send({ message: "Logout successful" });
    } catch (e) {
        log.error("Logout Unsuccessful");
        return res.status(403).send({ error: "Logout Unsuccessful" });
    }
};
