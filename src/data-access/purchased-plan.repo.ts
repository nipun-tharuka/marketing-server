import { Types } from "mongoose";
import {Plan} from "../models/plan.model";
import {PurchasedPlan} from "../models/purchaged-plan.model";
const ObjectId = Types.ObjectId;

export const createPurchasedPlanRepo = (data: any) => {
    return new PurchasedPlan(data).save();
};

export const getLatestPurchasedPlanInfoRepo = (userId: any) => {
    return PurchasedPlan.aggregate([
        {
            $match: {
                customer: new ObjectId(userId)
            }
        },
        {
            $sort: {
                createdAt: -1
            }
        },
        {
            $limit: 1
        },
        {
            $lookup: {
                from: "plans",
                localField: "plan",
                foreignField: "_id",
                as: "plan"
            }
        },
        {
            $unwind: "$plan"
        },
        {
            $project: {
                _id: 1,
                plan: 1,
            }
        }
    ]).exec()
};
