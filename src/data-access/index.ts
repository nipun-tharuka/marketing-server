import config from "config";
import mongoose from "mongoose";
import { log } from "../util/logger";

export const initDatabase = async () => {
    try {
        mongoose.Promise = global.Promise;
        mongoose.set("strictQuery", false);
        const res = await mongoose.connect(config.get("db.path"), {});
        log.info("MongoDB Atlas connected");
    } catch (e) {
        log.error(`Database connection failed - ${JSON.stringify(e)}`);
    }
};
