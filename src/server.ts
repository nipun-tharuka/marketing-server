import bodyParser from "body-parser";
import config from "config";
import cors from "cors";
import express from "express";
import fileUpload from "express-fileupload";
import { initDatabase } from "./data-access";
import { routes } from "./routes";
import { log } from "./util/logger";

const app = express();
const port = process.env.PORT || config.get("server.port") || 3000;

// Database initiation
initDatabase();

// Server configuration
app.use(bodyParser.urlencoded({ limit: "10mb", extended: true }));
app.use(bodyParser.json({ limit: "10mb" }));
app.use(cors());
app.use(
    fileUpload({
        limits: {
            fileSize: 3500000 * 100, //10mb
        },
        abortOnLimit: true,
    }),
);

// Routes initialization
routes(app);

app.listen(port, () => {
    log.info(`SCAM API Server v${process.env.npm_package_version} started on PORT ${port}`);
});
