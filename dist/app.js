"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const categories_routes_1 = __importDefault(require("./modules/categories/categories.routes"));
const properties_public_routes_1 = __importDefault(require("./modules/properties/properties.public.routes"));
const properties_landlord_routes_1 = __importDefault(require("./modules/properties/properties.landlord.routes"));
const rentals_routes_1 = __importDefault(require("./modules/rentals/rentals.routes"));
const rentals_landlord_routes_1 = __importDefault(require("./modules/rentals/rentals.landlord.routes"));
const payments_routes_1 = __importDefault(require("./modules/payments/payments.routes"));
const reviews_routes_1 = __importDefault(require("./modules/reviews/reviews.routes"));
const admin_routes_1 = __importDefault(require("./modules/admin/admin.routes"));
const errorHandler_1 = require("./middlewares/errorHandler");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use((0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: {
        success: false,
        message: "Too many requests, please try again later",
        errorDetails: null,
    },
}));
app.get("/", (req, res) => {
    res.json({ success: true, message: "RentNest API is running" });
});
app.use("/api/auth", auth_routes_1.default);
app.use("/api/categories", categories_routes_1.default);
app.use("/api/properties", properties_public_routes_1.default);
app.use("/api/landlord/properties", properties_landlord_routes_1.default);
app.use("/api/rentals", rentals_routes_1.default);
app.use("/api/landlord", rentals_landlord_routes_1.default);
app.use("/api/payments", payments_routes_1.default);
app.use("/api/reviews", reviews_routes_1.default);
app.use("/api/admin", admin_routes_1.default);
app.use(errorHandler_1.notFoundHandler);
app.use(errorHandler_1.globalErrorHandler);
exports.default = app;
