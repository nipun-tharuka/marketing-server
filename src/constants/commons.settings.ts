class SETTINGS {
    public static USERS = {
        CUSTOMER: "CUSTOMER",
        ADMIN: "ADMIN",
    };
    public static PLAN_PERIOD = {
        UNLIMITED: "UNLIMITED",
        WEEK: "WEEK",
        DAY: "DAY",
    };
    public static FUND_TYPE = {
        USDT: "USDT",
        BANK: "BANK",
    };
    public static FUND_COLLECT_STATUS = {
        PENDING: "PENDING",
        APPROVED: "APPROVED",
    };
    public static FUND_PAY_STATUS = {
        PENDING: "PENDING",
        APPROVED: "APPROVED",
        REJECTED: "REJECTED",
        PAID: "PAID",
    };
    public static CURRENCY = [
        {
            name: "USD"
        },
        {
            name: "LKR"
        }
    ]
    public static EMAIL = {
        // Admin base template
        ADMIN_NEW_PASSWORD_SEND: "admin-new-password-send.ejs",

        // Customer base template
        CUSTOMER_SIGNUP: "customer-signup.ejs",
    };
}

export { SETTINGS };
