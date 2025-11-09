
import { log } from "../util/logger";
import {getOptionsPlansService, getPagedPlansService} from "../services/plan.service";
import {findAllNotificationService} from "../services/notification.service";
export const findAllNotificationController = async (req: any, res: any) => {
    try {
        const data = await findAllNotificationService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
