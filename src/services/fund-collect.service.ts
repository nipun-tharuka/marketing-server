

import { Types } from "mongoose";
import {createFundDepositRepo} from "../data-access/fund-collect.repo";
import {createNotificationService} from "./notification.service";
const ObjectId = Types.ObjectId;

// Customer
export const createFundDepositService = async (data: any) => {
    try {
        data.customer = new ObjectId(data.id)
        data.image = "http://media.istockphoto.com/id/1414801672/photo/cardboard-box-with-cosmetics-product-in-front-od-open-door-buying-online-and-delivery.jpg?s=612x612&w=0&k=20&c=SA9VCzp-QtpzlliX8dM_uoH8K20U1gHqYfsWP08aLl0="
        const fund = await createFundDepositRepo(data)
        await createNotificationService(data.id, `New fund deposit request created`)
        return fund
    } catch (e) {
        throw e
    }
}
