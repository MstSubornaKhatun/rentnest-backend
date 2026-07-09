import { PrismaClient } from "@prisma/client";
import { AppError } from "../../utils/AppError";

const prisma = new PrismaClient();

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });
};

export const updateUserStatus = async (
  id: string,
  status: "ACTIVE" | "BANNED",
) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new AppError("User not found", 404);
  return prisma.user.update({ where: { id }, data: { status } });
};

export const getAllProperties = async () => {
  return prisma.property.findMany({
    include: {
      landlord: { select: { name: true, email: true } },
      category: true,
    },
  });
};

export const getAllRentals = async () => {
  return prisma.rentalRequest.findMany({
    include: {
      property: true,
      tenant: { select: { name: true, email: true } },
    },
  });
};
