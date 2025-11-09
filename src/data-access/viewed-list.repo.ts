import { Types } from "mongoose";
import {Plan} from "../models/plan.model";
import {PurchasedPlan} from "../models/purchaged-plan.model";
import {ViewedList} from "../models/viewed-list.model";
import {createViewedListItemService} from "../services/product.service";
const ObjectId = Types.ObjectId;

export const createViewedListItemRepo = (data: any) => {
    return new ViewedList(data).save();
};

export const viewedListCountTodayRepo = (userId: any) => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    return ViewedList.countDocuments({
        customer: new ObjectId(userId),
        createdAt: {
            $gte: startOfDay,
            $lte: endOfDay
        }
    }).exec();
};
