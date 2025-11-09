import {log} from "../util/logger";
import {
    getBalanceAmountService,
    getDepositAmountService,
    getIncomeAmountService,
    getWithdrawAmountService
} from "../services/dashboard.service";

export const getBalanceAmountController = async (req: any, res: any) => {
    try {
        const data = await getBalanceAmountService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
export const getIncomeAmountController = async (req: any, res: any) => {
    try {
        const data = await getIncomeAmountService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
export const getWithdrawAmountController = async (req: any, res: any) => {
    try {
        const data = await getWithdrawAmountService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
export const getDepositAmountController = async (req: any, res: any) => {
    try {
        const data = await getDepositAmountService(req.user.userId);
        res.send(data);
    } catch (e) {
        log.error(JSON.stringify(e));
        return res.status(400).send(e);
    }
};
