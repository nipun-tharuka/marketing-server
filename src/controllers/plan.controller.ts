
import { log } from "../util/logger";
import {createPurchasedPlanService, getOptionsPlansService, getPagedPlansService} from "../services/plan.service";
// Admin
export const getOptionsPlansByAdminController = async (req: any, res: any) => {
    try {
        const data = await getOptionsPlansService();
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};

// Customer
export const getPagedPlansController = async (req: any, res: any) => {
    try {
        const data = await getPagedPlansService({...req.body, userId: req.user.userId});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};

export const createPurchasedPlanController = async (req: any, res: any) => {
    try {
        const data = await createPurchasedPlanService(req.user.userId, req.body);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
