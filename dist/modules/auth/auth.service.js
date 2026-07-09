"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const AppError_1 = require("../../utils/AppError");
const prisma = new client_1.PrismaClient();
const registerUser = async (data) => {
    const existing = await prisma.user.findUnique({
        where: { email: data.email },
    });
    if (existing)
        throw new AppError_1.AppError("Email already in use", 400);
    const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
    const user = await prisma.user.create({
        data: { ...data, password: hashedPassword },
    });
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
        throw new AppError_1.AppError("Invalid email or password", 401);
    if (user.status === "BANNED")
        throw new AppError_1.AppError("Your account has been banned", 403);
    const isMatch = await bcryptjs_1.default.compare(password, user.password);
    if (!isMatch)
        throw new AppError_1.AppError("Invalid email or password", 401);
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
    const { password: pw, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
};
exports.loginUser = loginUser;
const getMe = async (userId) => {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user)
        throw new AppError_1.AppError("User not found", 404);
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};
exports.getMe = getMe;
