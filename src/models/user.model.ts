import bcrypt from "bcrypt";
import { Document, model, Schema } from "mongoose";
import {SETTINGS} from "../constants/commons.settings";
import { isEmail } from "validator";

export interface IUser extends Document {
    _id: string;
    role: string;
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    password: string;
    countryCode: string;
    mobile: string;
    referralUser: IUser | null
    image: string,
    active: boolean;
    createdAt: any;
    updatedAt: any;
    __v: any;
}

export const UserSchema = new Schema<IUser>(
    {
        role: {
            type: Schema.Types.String,
            enum: [SETTINGS.USERS.ADMIN, SETTINGS.USERS.CUSTOMER],
            default: SETTINGS.USERS.CUSTOMER,
            required: [true, "Role is required"],
        },
        firstname: {
            type: Schema.Types.String,
            required: [true, "First name is required"],
        },
        lastname: {
            type: Schema.Types.String,
            required: [true, "Last name is required"],
        },
        countryCode: {
            type: Schema.Types.String,
            required: [true, "Country code is required"],
        },
        mobile: {
            type: Schema.Types.String,
            required: [true, "Mobile number is required"],
        },
        username: {
            type: Schema.Types.String,
            required: [true, "Username is required"],
            unique: true,
            immutable: true
        },
        email: {
            type: String,
            unique: true,
            uniqueCaseInsensitive: true,
            required: [true, "Email is required"],
            validator: [isEmail, "Invalid Email"],
            lowercase: true,
            immutable: true, // Prevent updates to this field
        },
        password: {
            type: Schema.Types.String,
            required: [true, "Password is required"],
        },
        image: {
            type: Schema.Types.String,
        },
        referralUser: {
            ref: "users",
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

UserSchema.pre("save", function (next) {
    const admin: IUser = this;
    if (!admin.isModified("password")) {
        return next();
    }
    bcrypt.genSalt(12, (err, salt) => {
        if (err) {
            return next(err);
        }
        bcrypt.hash(admin.password, salt, (err, hash) => {
            if (err) {
                return next(err);
            }
            admin.password = hash;
            next();
        });
    });
});

export const User = model<IUser>("User", UserSchema);
