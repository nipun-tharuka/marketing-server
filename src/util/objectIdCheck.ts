import { Types } from "mongoose";
const ObjectId = Types.ObjectId;

export const objectIdValidationCheck = async (id: any) => {
        const isValidObjectId = (id: string) => {
            if (ObjectId.isValid(id)) {
                return String(new ObjectId(id)) === id;
            }
            return false;
        };

        try {
            if (!isValidObjectId(id)) {
                throw {message: "Invalid referralUser ObjectId", idCheck: true};
            }
        } catch (e) {
            throw e
        }
};
