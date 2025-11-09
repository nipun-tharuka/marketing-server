import { Document, model, Schema } from "mongoose";
import {SETTINGS} from "../constants/commons.settings";
import {IUser} from "./user.model";
import {IPlan} from "./plan.model";
import {IProduct} from "./product.model";

export interface IFundPay extends Document {
    _id: string;
    customer: IUser;
    type: string;
    currency: string;
    amount: number;
    charge: number;
    accNum: number;
    accName: string;
    accBranch: string;
    accBank: string;
    // transId: string;
    status: string;
    // confirmed: boolean;
    // paid: boolean;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const FundPaySchema = new Schema<IFundPay>(
    {
        customer: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: [true, "Customer is required"],
        },
        type: {
            type: Schema.Types.String,
            enum: [SETTINGS.FUND_TYPE.USDT, SETTINGS.FUND_TYPE.BANK],
            required: [true, "Type is required"],
        },
        currency: {
            type: Schema.Types.String,
            required: [true, "Currency is required"],
        },
        amount: {
            type: Schema.Types.Number,
            required: [true, "Amount is required"],
            min: 0
        },
        charge: {
            type: Schema.Types.Number,
            min: 0
        },
        accNum: {
            type: Schema.Types.Number,
            required: [true, "Account number is required"],
        },
        accName: {
            type: Schema.Types.String,
            required: [true, "Account name is required"],
        },
        accBranch: {
            type: Schema.Types.String,
            required: [true, "Account branch is required"],
        },
        accBank: {
            type: Schema.Types.String,
            required: [true, "Account bank is required"],
        },
        // transId: {
        //     type: Schema.Types.String,
        //     required: [true, "Trans ID  is required"]
        // },
        status: {
            type: Schema.Types.String,
            enum: [SETTINGS.FUND_PAY_STATUS.PENDING, SETTINGS.FUND_PAY_STATUS.APPROVED, SETTINGS.FUND_PAY_STATUS.REJECTED, SETTINGS.FUND_PAY_STATUS.PAID],
            default: SETTINGS.FUND_PAY_STATUS.PENDING,
            required: [true, "Status  is required"]
        },
        // confirmed: {
        //     type: Boolean,
        //     default: false,
        // },
        // paid: {
        //     type: Boolean,
        //     default: false,
        // },
    },
    {
        timestamps: true,
    }
);

export const FundPay = model<IFundPay>("FundPay", FundPaySchema);
