"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRequestStatus = exports.getRequestsForLandlord = exports.getRentalRequestById = exports.getMyRentalRequests = exports.createRentalRequest = void 0;
const client_1 = require("@prisma/client");
const AppError_1 = require("../../utils/AppError");
const prisma = new client_1.PrismaClient();
const createRentalRequest = async (tenantId, data) => {
    const property = await prisma.property.findUnique({
        where: { id: data.propertyId },
    });
    if (!property)
        throw new AppError_1.AppError("Property not found", 404);
    if (property.status !== "AVAILABLE")
        throw new AppError_1.AppError("Property is not available", 400);
    return prisma.rentalRequest.create({
        data: {
            tenantId,
            propertyId: data.propertyId,
            moveInDate: new Date(data.moveInDate),
            message: data.message,
        },
    });
};
exports.createRentalRequest = createRentalRequest;
const getMyRentalRequests = async (tenantId) => {
    return prisma.rentalRequest.findMany({
        where: { tenantId },
        include: { property: true, payment: true },
        orderBy: { createdAt: "desc" },
    });
};
exports.getMyRentalRequests = getMyRentalRequests;
const getRentalRequestById = async (id) => {
    const rental = await prisma.rentalRequest.findUnique({
        where: { id },
        include: {
            property: true,
            tenant: { select: { name: true, email: true } },
            payment: true,
        },
    });
    if (!rental)
        throw new AppError_1.AppError("Rental request not found", 404);
    return rental;
};
exports.getRentalRequestById = getRentalRequestById;
// For landlords
const getRequestsForLandlord = async (landlordId) => {
    return prisma.rentalRequest.findMany({
        where: { property: { landlordId } },
        include: {
            property: true,
            tenant: { select: { name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
    });
};
exports.getRequestsForLandlord = getRequestsForLandlord;
const updateRequestStatus = async (landlordId, id, status) => {
    const rental = await prisma.rentalRequest.findUnique({
        where: { id },
        include: { property: true },
    });
    if (!rental)
        throw new AppError_1.AppError("Rental request not found", 404);
    if (rental.property.landlordId !== landlordId)
        throw new AppError_1.AppError("Not authorized", 403);
    if (rental.status !== "PENDING")
        throw new AppError_1.AppError("This request has already been processed", 400);
    return prisma.rentalRequest.update({ where: { id }, data: { status } });
};
exports.updateRequestStatus = updateRequestStatus;
