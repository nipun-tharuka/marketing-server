import {Types} from "mongoose";
import {User} from "../models/user.model";
import {SETTINGS} from "../constants/commons.settings";

const ObjectId = Types.ObjectId;

// Customer
export const getPagedReferralByCustomerRepo = (data: any) => {
    const {pageIndex, pageSize, sortField, sortOrder, filters, id} = data;
    const {
        searchText,
    } = filters;
    return User.aggregate([
        {
            $match: {
                referralUser: new ObjectId(id),
                active: true,
                role: SETTINGS.USERS.CUSTOMER,
            },
        },
        {
            $project: {
                _id: 1,
                firstname: 1,
                lastname: 1,
                username: 1,
                email: 1,
                countryCode: 1,
                mobile: 1,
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
