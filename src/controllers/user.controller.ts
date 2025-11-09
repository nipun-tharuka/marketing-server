
import { log } from "../util/logger";
import {
    adminUserGetService, changePasswordService,
    createCustomerService,
    customerUserGetService,
    findOneAndUpdateByIdUserProfileService
} from "../services/user.service";

// Admin controller
export const adminUserGetController = async (req: any, res: any) => {
    try {
        const data = await adminUserGetService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};

// Customer controller
export const customerSignupController = async (req: any, res: any) => {
    log.info("Creating customer");
    try {
        const data = await createCustomerService(req.body);
        res.send(data);
        log.info("Creating customer completed");
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};

export const customerUserGetController = async (req: any, res: any) => {
    try {
        const data = await customerUserGetService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};

export const updateProfileController = async (req: any, res: any) => {
    try {
        const data = await findOneAndUpdateByIdUserProfileService(req.user.userId, req.body, req.files?.file);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};


export const changePasswordController = async (req: any, res: any) => {
    try {
        const data = await changePasswordService(req.user.userId, req.body);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
