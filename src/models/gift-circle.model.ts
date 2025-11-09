import { Document, model, Schema } from "mongoose";
import {SETTINGS} from "../constants/commons.settings";
import {IUser} from "./user.model";
import {IPlan} from "./plan.model";
import {IProduct} from "./product.model";

export interface IGiftCircle extends Document {
    _id: string;
    customer: IUser;
    clam: boolean;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const GiftCircleSchema = new Schema<IGiftCircle>(
    {
        customer: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: [true, "Customer is required"],
        },
        clam: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

export const GiftCircle = model<IGiftCircle>("GiftCircle", GiftCircleSchema);
