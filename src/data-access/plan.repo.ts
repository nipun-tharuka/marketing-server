import { Types } from "mongoose";
import {Plan} from "../models/plan.model";
const ObjectId = Types.ObjectId;

export const createPlanRepo = (data: any) => {
    return new Plan(data).save();
};

export const getPagedPlanRepo = (data: any) => {
    const {pageIndex, pageSize, sortField, sortOrder, filters, userId} = data;
    const {
        searchText,
    } = filters;
    return Plan.aggregate([
        {
            $match: {
                active: true,
            },
        },
        {
            $lookup: {
                from: "purchasedplans",
                let: {
                    planId: "$_id",
                    userId: new ObjectId(userId)
                }, // Expose plan _id as planId
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    { $eq: ["$plan", "$$planId"] }, // match planId from purchasePlan with plan's _id
                                    {
                                        $eq: ["$customer", "$$userId"]
                                    } // match userId with supplied user
                                ]
                            }
                        }
                    }
                ],
                as: "purchasePlans"
            }
        },
        {
            $addFields: {
                purchased: {
                    $gt: [{ $size: "$purchasePlans" }, 0]
                } // true if length > 0 else false
            }
        },
        {
            $project: {
                _id: 1,
                level: 1,
                title: 1,
                price: 1,
                period: 1,
                dailyLimit: 1,
                incomeRange: 1,
                createdAt: 1,
                updatedAt: 1,
                purchased: 1,
                searchText: {
                    $concat: ["$title", " ",],
                },
            },
        },
        {
            $match: {
                searchText: {
                    $regex: searchText ? searchText : "",
                    $options: "i",
                }
            },
        },
        {
            $facet: {
                metadata: [{$count: "total"}, {$addFields: {page: pageIndex || 1}}],
                data: [
                    {
                        $sort: {
                            [sortField || "createdAt"]: sortOrder || -1,
                        },
                    },
                    {$skip: (pageSize || 10) * ((pageIndex || 1) - 1) || 0},
                    {$limit: pageSize || 10},
                ],
            },
        },
    ]).exec();
};

export const getOptionsPlanRepo = () => {
    return Plan.aggregate([
        {
            $project: {
                label: "$title",
                value: "$_id",
                _id: 0
            }
        }
    ]);
};
