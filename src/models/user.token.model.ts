import {Document, model, Schema} from "mongoose";

export interface IRefreshToken extends Document {
    _id: string;
    user: any;
    refreshToken: string;
    createdAt: any;
    __v: any;
}

export const TokenSchema = new Schema<IRefreshToken>({
    user: {
        type: Schema.Types.ObjectId,
        immutable: true,
    },
    refreshToken: {
        type: String,
        immutable: true,
    },
}, {
    timestamps: true,
});

export const RefreshToken = model<IRefreshToken>("RefreshToken", TokenSchema);
