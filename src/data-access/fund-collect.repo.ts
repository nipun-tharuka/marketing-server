import {Types} from "mongoose";
import {FundCollect} from "../models/fund-collect.model";

const ObjectId = Types.ObjectId;

// Customer
export const createFundDepositRepo = (data: any) => {
    return new FundCollect(data).save();
};
