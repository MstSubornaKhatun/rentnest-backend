import { PrismaClient } from "@prisma/client";
import { AppError } from "../../utils/AppError";

const prisma = new PrismaClient();

export const createRentalRequest = async (tenantId: string, data: any) => {
  const property = await prisma.property.findUnique({
    where: { id: data.propertyId },
  });
  if (!property) throw new AppError("Property not found", 404);
  if (property.status !== "AVAILABLE")
    throw new AppError("Property is not available", 400);

  return prisma.rentalRequest.create({
    data: {
      tenantId,
      propertyId: data.propertyId,
      moveInDate: new Date(data.moveInDate),
      message: data.message,
    },
  });
};

export const getMyRentalRequests = async (tenantId: string) => {
  return prisma.rentalRequest.findMany({
    where: { tenantId },
    include: { property: true, payment: true },
    orderBy: { createdAt: "desc" },
  });
};

export const getRentalRequestById = async (id: string) => {
  const rental = await prisma.rentalRequest.findUnique({
    where: { id },
    include: {
      property: true,
      tenant: { select: { name: true, email: true } },
      payment: true,
    },
  });
  if (!rental) throw new AppError("Rental request not found", 404);
  return rental;
};

// For landlords
export const getRequestsForLandlord = async (landlordId: string) => {
  return prisma.rentalRequest.findMany({
    where: { property: { landlordId } },
    include: {
      property: true,
      tenant: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });
};

export const updateRequestStatus = async (
  landlordId: string,
  id: string,
  status: "APPROVED" | "REJECTED",
) => {
  const rental = await prisma.rentalRequest.findUnique({
    where: { id },
    include: { property: true },
  });
  if (!rental) throw new AppError("Rental request not found", 404);
  if (rental.property.landlordId !== landlordId)
    throw new AppError("Not authorized", 403);
  if (rental.status !== "PENDING")
    throw new AppError("This request has already been processed", 400);

  return prisma.rentalRequest.update({ where: { id }, data: { status } });
};
