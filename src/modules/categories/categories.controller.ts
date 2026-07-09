import { PrismaClient } from "@prisma/client";
import { catchAsync } from "../../utils/catchAsync";
import { AppError } from "../../utils/AppError";

const prisma = new PrismaClient();

export const getCategories = catchAsync(async (req, res) => {
  const categories = await prisma.category.findMany();
  res
    .status(200)
    .json({ success: true, message: "Categories fetched", data: categories });
});

export const createCategory = catchAsync(async (req, res) => {
  const { name } = req.body;
  if (!name) throw new AppError("Category name is required", 400);
  const category = await prisma.category.create({ data: { name } });
  res
    .status(201)
    .json({ success: true, message: "Category created", data: category });
});
