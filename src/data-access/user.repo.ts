import {Types} from "mongoose";
import {User} from "../models/user.model";

const ObjectId = Types.ObjectId;

export const findOneByUsernameRepo = (filters: any) => {
    return User.findOne(filters).exec();
};
export const findOneByIdRepo = (id: any) => {
    return User.findById(id).exec();
};
export const findOneRepo = (filters: any) => {
    return User.findOne(filters).exec();
};
export const findOneUserCheckRepo = (filters: any) => {
    return User.findOne(filters).lean();
};
export const findOneUserRouteCheckRepo = (filters: any) => {
    return User.findOne(filters).select("_id role firstname lastname username email countryCode mobile image").exec();
};
export const createUserRepo = (data: any) => {
    return new User(data).save();
};
export const findOneAndUpdateByIdUserRepo = (id: any, data: any) => {
    return User.findOneAndUpdate({_id: new ObjectId(id)}, {$set: {...data}}, {new: true}).exec();
};
