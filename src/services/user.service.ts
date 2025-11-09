import {log} from "../util/logger";
import {SETTINGS} from "../constants/commons.settings";
import {findOneAndDeleteUserRefreshTokenRepo} from "../data-access/token.repo";
import {validateUser} from "./token.service";
import {sendEmailService} from "./email.service";
import config from "config";
import {
    createUserRepo, findOneAndUpdateByIdUserRepo, findOneByIdRepo,
    findOneByUsernameRepo,
    findOneUserCheckRepo,
    findOneUserRouteCheckRepo
} from "../data-access/user.repo";
import {IUser} from "../models/user.model";
import { Types } from "mongoose";
import {objectIdValidationCheck} from "../util/objectIdCheck";
import bcrypt from "bcrypt";
import {hashPassword} from "../util/hash";
import {createNotificationService} from "./notification.service";
const ObjectId = Types.ObjectId;

export const signInService = async (username: string, password: string) => {
    try {
        const user: IUser = await findOneByUsernameRepo({username: username});
        if (!user) {
            throw {message: "Authentication failed, Retry!"};
        }
        if (!user.active) {
            throw {
                message: "Inactive User!",
            };
        }
        return await validateUser(password, user, user.role);
    } catch (e: any) {
        log.error(e.message);
        throw e;
    }
};

export const logoutService = async (id: any) => {
    try {
        await findOneAndDeleteUserRefreshTokenRepo({user: new ObjectId(id)});
        return {message: "Logout successfully!"}
    } catch (e: any) {
        throw e;
    }
};

export const createCustomerService = async (data: any) => {
    try {
        if (data.referralUser) {
            await objectIdValidationCheck(data.referralUser)
            const refuser = await findOneUserCheckRepo({_id: new ObjectId(data.referralUser), role: SETTINGS.USERS.CUSTOMER})
            if (!refuser) {
                throw {message: "Reference user link is wrong", existRefCheck: true};
            }
        }
        const existUser: any = await findOneUserCheckRepo({
            $or: [
                { username: data.username },
                { email: data.email }
            ]
        });
        if (existUser) {
            throw {message: "Email or Username is already existing!", existCheck: true};
        }
        const user: any = await createUserRepo({...data, role: SETTINGS.USERS.CUSTOMER});
        await createNotificationService(user._id, 'Welcome to amarican mall! Signup successful.')
        sendEmailService(
            SETTINGS.EMAIL.CUSTOMER_SIGNUP,
            {
                name: user.firstname,
                url: `${config.get("frontEndUrl")}/login`.toString(),
            },
            user.email,
            `Welcome to amarican mall`
        );
        return {_id: user._id, msg: "customer registration success"};

    } catch (e) {
        if (e.idCheck) {
            throw {message: "Reference user link is wrong", existRefCheck: true};
        }
        throw e;
    }
};
export const customerUserGetService = async (id: any) => {
    try {
        const user = await findOneUserRouteCheckRepo({_id: new ObjectId(id), role: SETTINGS.USERS.CUSTOMER});
        if (!user) throw {message: "Authentication failed, Retry!"}
        return user
    } catch (e: any) {
        throw e;
    }
};
export const adminUserGetService = async (id: any) => {
    try {
        const user = await findOneUserRouteCheckRepo({_id: new ObjectId(id), role: SETTINGS.USERS.ADMIN});
        if (!user) throw {message: "Authentication failed, Retry!"}
        return user
    } catch (e: any) {
        throw e;
    }
};

export const findOneAndUpdateByIdUserProfileService = async (id: any, data: any, file?: any) => {
    try {
        if (data.password) {
            throw {dataValid: false, message: "You can't update password here"}
        }
        if (typeof data.active === "boolean") {
            throw {dataValid: false, message: "You can't update status here"}
        }
        if (file) {
            // data.image = (await uploadFileService(file))?.url
        }
        const res = await findOneAndUpdateByIdUserRepo(id, data);
        return {
            _id: res?._id,
            role: res?.role,
            firstname: res?.firstname,
            lastname: res?.lastname,
            username: res?.username,
            email: res?.email,
            countryCode: res?.countryCode,
            mobile: res?.mobile,
            image: res?.image,
        }
    } catch (e: any) {
        throw e;
    }
};
export const changePasswordService = async (id, data) => {
    try {
        const user: IUser = await findOneByIdRepo(id);
        const result = await bcrypt.compare(data.oldPassword, user.password);
        if (!result) {
            throw { message: "You entered wrong old password" };
        }
        if (!data.password) {
            throw { message: "Password id required" };
        }
        data.password = await hashPassword(data.password);
        await findOneAndUpdateByIdUserRepo(id, {password: data.password});
        return { done: true, message: "Change password  successfully" };
    } catch (e) {
        throw e;
    }
};
