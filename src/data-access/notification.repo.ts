import {Types} from "mongoose";
import {Notification} from "../models/notification.model";

const ObjectId = Types.ObjectId;

export const createNotificationRepo = (data: any) => {
    return new Notification(data).save();
};

export const findAllNotificationRepo = (id: any) => {
    return Notification.find({user: new ObjectId(id)}).sort({createdAt: -1}).exec();
};
