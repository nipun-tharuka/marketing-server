import { Document, model, Schema } from "mongoose";
import {IUser} from "./user.model";

export interface INotification extends Document {
    _id: string;
    user: IUser;
    content: string;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const NotificationSchema = new Schema<INotification>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "users",
            required: [true, "Level is required"],
        },
        content: {
            type: Schema.Types.String,
            required: [true, "Notification Name is required"],
        },
    },
    {
        timestamps: true,
    }
);

export const Notification = model<INotification>("Notification", NotificationSchema);
