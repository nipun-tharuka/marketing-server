
import { Types } from "mongoose";
import {createNotificationRepo, findAllNotificationRepo} from "../data-access/notification.repo";
const ObjectId = Types.ObjectId;

export const createNotificationService = async (userID, content) => {
    try {
       return await createNotificationRepo({user: userID, content})
    } catch (e) {
        throw e
    }
}

export const findAllNotificationService = async (id) => {
    try {
       return await findAllNotificationRepo(id)
    } catch (e) {
        throw e
    }
}
