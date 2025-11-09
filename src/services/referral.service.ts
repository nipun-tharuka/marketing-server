
import { Types } from "mongoose";
import {getPagedReferralByCustomerRepo} from "../data-access/referral.repo";
const ObjectId = Types.ObjectId;

// Customer
export const getPagedReferralByCustomerService = async (data: any) => {
    try {
        return await getPagedReferralByCustomerRepo(data)
    } catch (e) {
        throw e
    }
}
