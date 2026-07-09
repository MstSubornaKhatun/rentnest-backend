"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.me = exports.login = exports.register = void 0;
const catchAsync_1 = require("../../utils/catchAsync");
const auth_service_1 = require("./auth.service");
exports.register = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = await (0, auth_service_1.registerUser)(req.body);
    res
        .status(201)
        .json({ success: true, message: "Registered successfully", data: user });
});
exports.login = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const { email, password } = req.body;
    const result = await (0, auth_service_1.loginUser)(email, password);
    res
        .status(200)
        .json({ success: true, message: "Login successful", data: result });
});
exports.me = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = await (0, auth_service_1.getMe)(req.user.id);
    res.status(200).json({ success: true, message: "User fetched", data: user });
});
