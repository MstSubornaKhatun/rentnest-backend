import { catchAsync } from "../../utils/catchAsync";
import * as service from "./payments.service";
import { AuthRequest } from "../../middlewares/auth";

export const createPayment = catchAsync(async (req: AuthRequest, res) => {
  const { rentalRequestId } = req.body;
  const result = await service.createPaymentSession(
    req.user!.id,
    rentalRequestId,
  );
  res
    .status(201)
    .json({ success: true, message: "Payment session created", data: result });
});

export const confirmPayment = catchAsync(async (req, res) => {
  const { sessionId } = req.body;
  const payment = await service.confirmPayment(sessionId);
  res
    .status(200)
    .json({ success: true, message: "Payment status updated", data: payment });
});

export const getMyPayments = catchAsync(async (req: AuthRequest, res) => {
  const payments = await service.getMyPayments(req.user!.id);
  res
    .status(200)
    .json({ success: true, message: "Payments fetched", data: payments });
});

export const getPaymentById = catchAsync(async (req, res) => {
  const payment = await service.getPaymentById(req.params.id as string);
  res
    .status(200)
    .json({ success: true, message: "Payment fetched", data: payment });
});
