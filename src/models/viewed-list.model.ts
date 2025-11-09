import { Document, model, Schema } from "mongoose";
import {SETTINGS} from "../constants/commons.settings";
import {IUser} from "./user.model";
import {IPlan} from "./plan.model";
import {IProduct} from "./product.model";

export interface IViewedList extends Document {
    _id: string;
    customer: IUser;
    product: IProduct;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const ViewedListSchema = new Schema<IViewedList>(
    {
        customer: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: [true, "Customer is required"],
        },
        product: {
            type: Schema.Types.ObjectId,
            ref: "products",
            required: [true, "Product is required"],
        },
    },
    {
        timestamps: true,
    }
);

export const ViewedList = model<IViewedList>("ViewedList", ViewedListSchema);
