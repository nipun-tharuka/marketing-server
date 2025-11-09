
import { log } from "../util/logger";
import {
    createProductService, createViewedListItemService,
    getPagedProductByAdminService,
    getPagedProductByCustomerService
} from "../services/product.service";
import {getPagedPlansService} from "../services/plan.service";

export const adminCreateProductController = async (req: any, res: any) => {
    try {
        const data = await createProductService({...req.body, file: req?.files?.file});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};

export const getPagedProductByAdminController = async (req: any, res: any) => {
    try {
        const data = await getPagedProductByAdminService(req.body);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
export const getPagedProductByCustomerController = async (req: any, res: any) => {
    try {
        const data = await getPagedProductByCustomerService({...req.body, userId: req.user.userId});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
export const createViewedListItemController = async (req: any, res: any) => {
    try {
        const data = await createViewedListItemService({...req.body, userId: req.user.userId});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
