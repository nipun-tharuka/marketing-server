
import { Types } from "mongoose";
import {createFundPayRepo, getPagedFundPayByCustomerRepo} from "../data-access/fund-pay.repo";
import {toNumber} from "lodash";
import {createNotificationService} from "./notification.service";
const ObjectId = Types.ObjectId;

// Customer
export const createFundPayService = async (data: any) => {
    try {
        data.customer = new ObjectId(data.id)
        data.accNum = toNumber(data.accNum)
        const fund = await createFundPayRepo(data)
        await createNotificationService(data.id, `Fund Pay of amount ${data.amount} created successfully.`)
        return fund;
    } catch (e) {
        throw e
    }
}
export const getPagedFundPayByCustomerService = async (data: any) => {
    try {
        return await getPagedFundPayByCustomerRepo(data)
    } catch (e) {
        throw e
    }
}
