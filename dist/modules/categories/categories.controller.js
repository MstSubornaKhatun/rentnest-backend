"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategory = exports.getCategories = void 0;
const client_1 = require("@prisma/client");
const catchAsync_1 = require("../../utils/catchAsync");
const AppError_1 = require("../../utils/AppError");
const prisma = new client_1.PrismaClient();
exports.getCategories = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const categories = await prisma.category.findMany();
    res
        .status(200)
        .json({ success: true, message: "Categories fetched", data: categories });
});
exports.createCategory = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const { name } = req.body;
    if (!name)
        throw new AppError_1.AppError("Category name is required", 400);
    const category = await prisma.category.create({ data: { name } });
    res
        .status(201)
        .json({ success: true, message: "Category created", data: category });
});
