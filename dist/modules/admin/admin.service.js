"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllRentals = exports.getAllProperties = exports.updateUserStatus = exports.getAllUsers = void 0;
const client_1 = require("@prisma/client");
const AppError_1 = require("../../utils/AppError");
const prisma = new client_1.PrismaClient();
const getAllUsers = async () => {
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
exports.getAllUsers = getAllUsers;
const updateUserStatus = async (id, status) => {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user)
        throw new AppError_1.AppError("User not found", 404);
    return prisma.user.update({ where: { id }, data: { status } });
};
exports.updateUserStatus = updateUserStatus;
const getAllProperties = async () => {
    return prisma.property.findMany({
        include: {
            landlord: { select: { name: true, email: true } },
            category: true,
        },
    });
};
exports.getAllProperties = getAllProperties;
const getAllRentals = async () => {
    return prisma.rentalRequest.findMany({
        include: {
            property: true,
            tenant: { select: { name: true, email: true } },
        },
    });
};
exports.getAllRentals = getAllRentals;
