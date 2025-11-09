import { Document, model, Schema } from "mongoose";
import {IUser} from "./user.model";
import {IPlan} from "./plan.model";

export interface IPurchasedPlan extends Document {
    _id: string;
    customer: IUser;
    plan: IPlan;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const PurchasedPlanSchema = new Schema<IPurchasedPlan>(
    {
        customer: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: [true, "Customer is required"],
        },
        plan: {
            type: Schema.Types.ObjectId,
            ref: "plans",
            required: [true, "Plan is required"],
        },
    },
    {
        timestamps: true,
    }
);

export const PurchasedPlan = model<IPurchasedPlan>("PurchasedPlan", PurchasedPlanSchema);
