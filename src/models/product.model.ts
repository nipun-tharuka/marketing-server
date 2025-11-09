import { Document, model, Schema } from "mongoose";
import {IPlan} from "./plan.model";

export interface IProduct extends Document {
    _id: string;
    title: string;
    description: string;
    image: string;
    rate: number;
    review: number;
    income: number;
    discount: number;
    stock: number;
    plan: IPlan;
    active: boolean;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const ProductSchema = new Schema<IProduct>(
    {
        title: {
            type: Schema.Types.String,
            required: [true, "Title is required"],
        },
        description: {
            type: Schema.Types.String,
        },
        image: {
            type: Schema.Types.String,
            required: [true, "Image is required"],
        },
        rate: {
            type: Schema.Types.Number,
            max: 5,
            min: 0,
            default: 0,
            required: [true, "Rate is required"],
        },
        review: {
            type: Schema.Types.Number,
            default: 0,
        },
        income: {
            type: Number,
            required: [true, 'Income field is required'],
            min: [0, 'Income must be at least 0'],
            default: 0,
            validate: {
                validator: (value) => {
                    if (value === null || value === undefined) return true;
                    const decimalPart = value.toString().split('.')[1];
                    return !decimalPart || decimalPart.length <= 2;
                },
                message: 'Income can have maximum 2 decimal places'
            }
        },
        discount: {
            type: Schema.Types.Number,
        },
        stock: {
            type: Schema.Types.Number,
        },
        plan: {
            ref: "plans",
            type: Schema.Types.ObjectId
        },
        active: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Product = model<IProduct>("Product", ProductSchema);
