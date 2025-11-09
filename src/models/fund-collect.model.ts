import { Document, model, Schema } from "mongoose";
import {SETTINGS} from "../constants/commons.settings";
import {IUser} from "./user.model";
import {isEmail} from "validator";

export interface IFundCollect extends Document {
    _id: string;
    customer: IUser;
    type: string;
    currency: string;
    amount: number;
    charge: number;
    // code: string;
    // transId: string;
    name: string;
    email: string;
    image: string;
    bank: string;
    status: string;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const FundCollectSchema = new Schema<IFundCollect>(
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
        // code: {
        //     type: Schema.Types.String,
        //     required: [true, "Code  is required"]
        // },
        // transId: {
        //     type: Schema.Types.String,
        //     required: [true, "Trans ID  is required"]
        // },
        name: {
            type: Schema.Types.String,
            required: [true, "Name  is required"]
        },
        email: {
            type: String,
            uniqueCaseInsensitive: true,
            required: [true, "Email is required"],
            validator: [isEmail, "Invalid Email"],
            lowercase: true,
            immutable: true, // Prevent updates to this field
        },
        image: {
            type: Schema.Types.String,
            required: [true, "Image url  is required"]
        },
        bank: {
            type: Schema.Types.String,
            required: [true, "Bank name  is required"]
        },
        status: {
            type: Schema.Types.String,
            enum: [SETTINGS.FUND_COLLECT_STATUS.PENDING, SETTINGS.FUND_COLLECT_STATUS.APPROVED],
            default: SETTINGS.FUND_COLLECT_STATUS.PENDING,
            required: [true, "Status  is required"]
        },
    },
    {
        timestamps: true,
    }
);

export const FundCollect = model<IFundCollect>("FundCollect", FundCollectSchema);
