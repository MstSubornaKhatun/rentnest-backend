"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReview = void 0;
const client_1 = require("@prisma/client");
const AppError_1 = require("../../utils/AppError");
const prisma = new client_1.PrismaClient();
const createReview = async (tenantId, data) => {
    const rental = await prisma.rentalRequest.findUnique({
        where: { id: data.rentalRequestId },
    });
    if (!rental)
        throw new AppError_1.AppError("Rental request not found", 404);
    if (rental.tenantId !== tenantId)
        throw new AppError_1.AppError("Not authorized", 403);
    if (rental.status !== "COMPLETED" && rental.status !== "ACTIVE") {
        throw new AppError_1.AppError("You can only review after your rental is active/completed", 400);
    }
    const existing = await prisma.review.findUnique({
        where: { rentalRequestId: data.rentalRequestId },
    });
    if (existing)
        throw new AppError_1.AppError("You already reviewed this rental", 400);
    return prisma.review.create({
        data: {
            tenantId,
            propertyId: rental.propertyId,
            rentalRequestId: data.rentalRequestId,
            rating: data.rating,
            comment: data.comment,
        },
    });
};
exports.createReview = createReview;
