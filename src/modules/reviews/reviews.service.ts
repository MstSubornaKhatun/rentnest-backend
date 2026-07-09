import { PrismaClient } from "@prisma/client";
import { AppError } from "../../utils/AppError";

const prisma = new PrismaClient();

export const createReview = async (tenantId: string, data: any) => {
  const rental = await prisma.rentalRequest.findUnique({
    where: { id: data.rentalRequestId },
  });
  if (!rental) throw new AppError("Rental request not found", 404);
  if (rental.tenantId !== tenantId) throw new AppError("Not authorized", 403);
  if (rental.status !== "COMPLETED" && rental.status !== "ACTIVE") {
    throw new AppError(
      "You can only review after your rental is active/completed",
      400,
    );
  }

  const existing = await prisma.review.findUnique({
    where: { rentalRequestId: data.rentalRequestId },
  });
  if (existing) throw new AppError("You already reviewed this rental", 400);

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
