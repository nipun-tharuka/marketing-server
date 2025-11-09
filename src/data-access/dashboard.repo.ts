import {FundCollect} from "../models/fund-collect.model";
import { Types } from "mongoose";
import {FundPay} from "../models/fund-pay.model";
import {ViewedList} from "../models/viewed-list.model";
const ObjectId = Types.ObjectId;

// export const getBalanceAmountRepo = (userId) => {
//     return ViewedList.aggregate([
//         {
//             $match: {
//                 customer: new ObjectId(userId)
//             }
//         },
//         {
//             $lookup: {
//                 from: "products",
//                 localField: "product",
//                 foreignField: "_id",
//                 as: "product"
//             }
//         },
//         {
//             $unwind: "$product"
//         },
//         {
//             $group: {
//                 _id: "$customer",
//                 totalAmount: {
//                     $sum: "$product.income"
//                 },
//             }
//         },
//     ]).exec()
// }
export const getIncomeAmountRepo = (userId) => {
    return ViewedList.aggregate([
        {
            $match: {
                customer: new ObjectId(userId)
            }
        },
        {
            $lookup: {
                from: "products",
                localField: "product",
                foreignField: "_id",
                as: "product"
            }
        },
        {
            $unwind: "$product"
        },
        {
            $group: {
                _id: "$customer",
                totalAmount: {
                    $sum: "$product.income"
                },
            }
        },
    ]).exec()
}
export const getWithdrawAmountRepo = (userId) => {
    return FundPay.aggregate([
        {
            $match: {
                customer: new ObjectId(userId)
            }
        },
        {
            $group: {
                _id: "$customer",
                totalAmount: {
                    $sum: "$amount"
                },
            }
        },
    ]).exec()
}
export const getDepositAmountRepo = (userId) => {
    return FundCollect.aggregate([
        {
            $match: {
                customer: new ObjectId(userId)
            }
        },
        {
            $group: {
                _id: "$customer",
                totalAmount: {
                    $sum: "$amount"
                },
                // doc: { $first: "$$ROOT" }
            }
        },
        // {
        //     $replaceRoot: {
        //         newRoot: {
        //             $mergeObjects: [
        //                 "$doc",
        //                 {
        //                     totalAmount: "$totalAmount"
        //                 }
        //             ]
        //         }
        //     }
        // }
    ]).exec()
}
