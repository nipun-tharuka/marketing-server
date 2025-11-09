
import { log } from "../util/logger";
import {createFundDepositService} from "../services/fund-collect.service";

export const createFundDepositController = async (req: any, res: any) => {
    try {
        const data = await createFundDepositService({...req.body, id: req.user.userId, file: req?.files?.file});
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
