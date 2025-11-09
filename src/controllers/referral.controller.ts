
import { log } from "../util/logger";
import {getPagedReferralByCustomerService} from "../services/referral.service";

export const getPagedReferralByCustomerController = async (req: any, res: any) => {
    try {
        const data = await getPagedReferralByCustomerService({...req.body, id: req.user.userId});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
