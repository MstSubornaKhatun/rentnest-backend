import { PrismaClient } from "@prisma/client";
import { stripe } from "../../config/stripe";
import { AppError } from "../../utils/AppError";

const prisma = new PrismaClient();

export const createPaymentSession = async (
  userId: string,
  rentalRequestId: string,
) => {
  const rental = await prisma.rentalRequest.findUnique({
    where: { id: rentalRequestId },
    include: { property: true },
  });

  if (!rental) throw new AppError("Rental request not found", 404);
  if (rental.tenantId !== userId) throw new AppError("Not authorized", 403);
  if (rental.status !== "APPROVED")
    throw new AppError("Rental request is not approved yet", 400);

  const existingPayment = await prisma.payment.findUnique({
    where: { rentalRequestId },
  });
  if (existingPayment && existingPayment.status === "COMPLETED") {
    throw new AppError("Payment already completed for this rental", 400);
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: rental.property.title },
          unit_amount: Math.round(rental.property.price * 100),
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/payment-cancel`,
    metadata: { rentalRequestId, userId },
  });

  await prisma.payment.upsert({
    where: { rentalRequestId },
    update: {
      transactionId: session.id,
      amount: rental.property.price,
      status: "PENDING",
    },
    create: {
      transactionId: session.id,
      amount: rental.property.price,
      method: "card",
      provider: "STRIPE",
      status: "PENDING",
      rentalRequestId,
      userId,
    },
  });

  return { checkoutUrl: session.url, sessionId: session.id };
};

export const confirmPayment = async (sessionId: string) => {
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  const payment = await prisma.payment.findUnique({
    where: { transactionId: sessionId },
  });
  if (!payment) throw new AppError("Payment record not found", 404);

  if (session.payment_status === "paid") {
    const updated = await prisma.payment.update({
      where: { transactionId: sessionId },
      data: { status: "COMPLETED", paidAt: new Date() },
    });
    await prisma.rentalRequest.update({
      where: { id: payment.rentalRequestId },
      data: { status: "ACTIVE" },
    });
    return updated;
  }

  return prisma.payment.update({
    where: { transactionId: sessionId },
    data: { status: "FAILED" },
  });
};

export const getMyPayments = async (userId: string) => {
  return prisma.payment.findMany({
    where: { userId },
    include: { rentalRequest: { include: { property: true } } },
  });
};

export const getPaymentById = async (id: string) => {
  const payment = await prisma.payment.findUnique({ where: { id } });
  if (!payment) throw new AppError("Payment not found", 404);
  return payment;
};
