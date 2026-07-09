"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProperty = exports.updateProperty = exports.createProperty = exports.getPropertyById = exports.getAllProperties = void 0;
const client_1 = require("@prisma/client");
const AppError_1 = require("../../utils/AppError");
const prisma = new client_1.PrismaClient();
const getAllProperties = async (query) => {
    const { location, minPrice, maxPrice, type, page = "1", limit = "10", } = query;
    const where = { status: "AVAILABLE" };
    if (location)
        where.location = { contains: location, mode: "insensitive" };
    if (type)
        where.type = type;
    if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice)
            where.price.gte = Number(minPrice);
        if (maxPrice)
            where.price.lte = Number(maxPrice);
    }
    const skip = (Number(page) - 1) * Number(limit);
    const [properties, total] = await Promise.all([
        prisma.property.findMany({
            where,
            skip,
            take: Number(limit),
            include: {
                category: true,
                landlord: { select: { name: true, email: true } },
            },
        }),
        prisma.property.count({ where }),
    ]);
    return { properties, total, page: Number(page), limit: Number(limit) };
};
exports.getAllProperties = getAllProperties;
const getPropertyById = async (id) => {
    const property = await prisma.property.findUnique({
        where: { id },
        include: {
            category: true,
            landlord: { select: { name: true, email: true } },
            reviews: true,
        },
    });
    if (!property)
        throw new AppError_1.AppError("Property not found", 404);
    return property;
};
exports.getPropertyById = getPropertyById;
const createProperty = async (landlordId, data) => {
    return prisma.property.create({ data: { ...data, landlordId } });
};
exports.createProperty = createProperty;
const updateProperty = async (landlordId, id, data) => {
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property)
        throw new AppError_1.AppError("Property not found", 404);
    if (property.landlordId !== landlordId)
        throw new AppError_1.AppError("Not authorized to update this property", 403);
    return prisma.property.update({ where: { id }, data });
};
exports.updateProperty = updateProperty;
const deleteProperty = async (landlordId, id) => {
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property)
        throw new AppError_1.AppError("Property not found", 404);
    if (property.landlordId !== landlordId)
        throw new AppError_1.AppError("Not authorized to delete this property", 403);
    return prisma.property.delete({ where: { id } });
};
exports.deleteProperty = deleteProperty;
