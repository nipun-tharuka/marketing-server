import { Document, model, Schema } from "mongoose";
import {SETTINGS} from "../constants/commons.settings";

export interface IPlan extends Document {
    _id: string;
    level: number;
    title: string;
    price: number;
    period: string;
    dailyLimit: number;
    incomeRange: string;
    active: boolean;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const PlanSchema = new Schema<IPlan>(
    {
        level: {
            type: Schema.Types.Number,
            required: [true, "Level is required"],
        },
        title: {
            type: Schema.Types.String,
            required: [true, "Plan Name is required"],
        },
        price: {
            type: Schema.Types.Number,
            min: 0,
            default: 0
        },
        period: {
            type: Schema.Types.String,
            enum: [SETTINGS.PLAN_PERIOD.UNLIMITED, SETTINGS.PLAN_PERIOD.WEEK, SETTINGS.PLAN_PERIOD.DAY],
            default: SETTINGS.PLAN_PERIOD.UNLIMITED,
            required: [true, "period is required"],
        },
        dailyLimit: {
            type: Schema.Types.Number,
            min: 0,
            default: 0,
            required: [true, "Daily limit is required"],
        },
        incomeRange: {
            type: Schema.Types.String,
            required: [true, "Income range is required"]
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

export const Plan = model<IPlan>("Plan", PlanSchema);
