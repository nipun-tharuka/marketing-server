import { getWelcomeMessage } from "../controllers";
import {customerUserRouter} from "./customer.user.routes";
import { AuthRouter} from "./auth.routes";
import {adminUserRouter} from "./admin.user.routes";
import {planRouter} from "./plan.routes";
import {productRouter} from "./product.routes";
import {referralRouter} from "./referral.routes";
import {fundCollectRouter} from "./fund-collect.routes";
import {fundPayRouter} from "./fund-pay.routes";
import {notificationRouter} from "./notification.routes";
import {dashboardRouter} from "./dashboard.routes";

export const routes = (app) => {
    app.get("/", getWelcomeMessage);
    app.use("/auth", AuthRouter);
    app.use("/admin", adminUserRouter);
    app.use("/customer", customerUserRouter);
    app.use("/plan-cus", planRouter);
    app.use("/plan-admin", planRouter);
    app.use("/product-admin", productRouter);
    app.use("/product-cus", productRouter);
    app.use("/referral-cus", referralRouter);
    app.use("/collect-cus", fundCollectRouter);
    app.use("/pay-cus", fundPayRouter);
    app.use("/notify", notificationRouter);
    app.use("/dash-cus", dashboardRouter);
    app.use("/dash-admin", dashboardRouter);
};
