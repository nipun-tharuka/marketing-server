import {Types} from "mongoose";
import {Product} from "../models/product.model";

const ObjectId = Types.ObjectId;

export const createProductRepo = (data: any) => {
    return new Product(data).save();
};
export const getPagedProductByAdminRepo = (data: any) => {
    const {pageIndex, pageSize, sortField, sortOrder, filters} = data;
    const {
        searchText,
    } = filters;
    return Product.aggregate([
        {
            $match: {
                active: true,
            },
        },
        {
            $lookup: {
                from: "plans",
                localField: "plan",
                foreignField: "_id",
                as: "plan",
            },
        },
        {
            $unwind: {
                path: "$plan",
            },
        },
        {
            $project: {
                _id: 1,
                title: 1,
                description: 1,
                image: 1,
                rate: 1,
                review: 1,
                income: 1,
                discount: 1,
                plan: "$plan.title",
                stock: 1,
                createdAt: 1,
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


// Customer
export const getPagedProductByCustomerRepo = (data: any) => {
    const {pageIndex, pageSize, sortField, sortOrder, filters, limit} = data;
    const {
        searchText,
    } = filters;
    return Product.aggregate([
        {
            $match: {
                active: true,
            },
        },
        { $sample: { size: limit} },
        {
            $project: {
                _id: 1,
                title: 1,
                description: 1,
                image: 1,
                rate: 1,
                review: 1,
                income: 1,
                discount: 1,
                stock: 1,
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
