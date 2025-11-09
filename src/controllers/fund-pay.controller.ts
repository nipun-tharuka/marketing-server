
import { log } from "../util/logger";
import {createFundPayService, getPagedFundPayByCustomerService} from "../services/fund-pay.service";

export const createFundPayController = async (req: any, res: any) => {
    try {
        const data = await createFundPayService({...req.body, id: req.user.userId});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
export const getPagedFundPayByCustomerController = async (req: any, res: any) => {
    try {
        const data = await getPagedFundPayByCustomerService({...req.body, id: req.user.userId});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
