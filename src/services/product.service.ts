
import { Types } from "mongoose";
import {
    createProductRepo,
    getPagedProductByAdminRepo,
    getPagedProductByCustomerRepo
} from "../data-access/product.repo";
import {getLatestPurchasedPlanInfoRepo} from "../data-access/purchased-plan.repo";
import {
    createViewedListItemRepo,
    viewedListCountTodayRepo
} from "../data-access/viewed-list.repo";
const ObjectId = Types.ObjectId;

export const createProductService = async (data: any) => {
    try {
        // data.image = (await uploadFileService(data.file))?.url
        data.image = "http://media.istockphoto.com/id/1414801672/photo/cardboard-box-with-cosmetics-product-in-front-od-open-door-buying-online-and-delivery.jpg?s=612x612&w=0&k=20&c=SA9VCzp-QtpzlliX8dM_uoH8K20U1gHqYfsWP08aLl0="
        const product: any = await createProductRepo(data);
        return {message: "Product create successfully!"};
    } catch (e) {
        throw e;
    }
};
export const getPagedProductByAdminService = async (data: any) => {
    try {
        return await getPagedProductByAdminRepo(data)
    } catch (e) {
        throw e
    }
}

// Customer
export const getPagedProductByCustomerService = async (data: any) => {
    try {
        const plan = (await getLatestPurchasedPlanInfoRepo(data.userId))[0]
        return await getPagedProductByCustomerRepo({...data, limit: Number(plan.plan.dailyLimit)})
    } catch (e) {
        throw e
    }
}

export const createViewedListItemService = async (data: any) => {
    try {
        const plan = (await getLatestPurchasedPlanInfoRepo(data.userId))[0]
        const viewedCount = await viewedListCountTodayRepo(data.userId)
        if (viewedCount >= plan.plan.dailyLimit) {
            throw {message: `You have reached your daily limit of ${plan.plan.dailyLimit} viewed products. Please upgrade your plan to continue viewing more products.`}
        }
        return await createViewedListItemRepo({
            customer: new ObjectId(data.userId),
            product: new ObjectId(data.pId)
        })
    } catch (e) {
        throw e
    }
}
