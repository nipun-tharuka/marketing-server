import {Types} from "mongoose";
import {FundPay} from "../models/fund-pay.model";

const ObjectId = Types.ObjectId;

// Customer
export const createFundPayRepo = (data: any) => {
    return new FundPay(data).save();
};
export const getPagedFundPayByCustomerRepo = (data: any) => {
    const {pageIndex, pageSize, sortField, sortOrder, filters, id} = data;
    const {
        searchText,
    } = filters;
    return FundPay.aggregate([
        {
            $match: {
                customer: new ObjectId(id),
            },
        },
        {
            $project: {
                _id: 1,
                amount: 1,
                status: 1,
                createdAt: 1,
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
