import { PrismaClient } from "@prisma/client";
import { AppError } from "../../utils/AppError";

const prisma = new PrismaClient();

export const getAllProperties = async (query: any) => {
  const {
    location,
    minPrice,
    maxPrice,
    type,
    page = "1",
    limit = "10",
  } = query;

  const where: any = { status: "AVAILABLE" };
  if (location) where.location = { contains: location, mode: "insensitive" };
  if (type) where.type = type;
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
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

export const getPropertyById = async (id: string) => {
  const property = await prisma.property.findUnique({
    where: { id },
    include: {
      category: true,
      landlord: { select: { name: true, email: true } },
      reviews: true,
    },
  });
  if (!property) throw new AppError("Property not found", 404);
  return property;
};

export const createProperty = async (landlordId: string, data: any) => {
  return prisma.property.create({ data: { ...data, landlordId } });
};

export const updateProperty = async (
  landlordId: string,
  id: string,
  data: any,
) => {
  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) throw new AppError("Property not found", 404);
  if (property.landlordId !== landlordId)
    throw new AppError("Not authorized to update this property", 403);
  return prisma.property.update({ where: { id }, data });
};

export const deleteProperty = async (landlordId: string, id: string) => {
  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) throw new AppError("Property not found", 404);
  if (property.landlordId !== landlordId)
    throw new AppError("Not authorized to delete this property", 403);
  return prisma.property.delete({ where: { id } });
};
