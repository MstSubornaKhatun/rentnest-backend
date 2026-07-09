import { catchAsync } from "../../utils/catchAsync";
import * as service from "./rentals.service";
import { AuthRequest } from "../../middlewares/auth";
import { AppError } from "../../utils/AppError";

export const createRentalRequest = catchAsync(async (req: AuthRequest, res) => {
  const rental = await service.createRentalRequest(req.user!.id, req.body);
  res
    .status(201)
    .json({ success: true, message: "Rental request submitted", data: rental });
});

export const getMyRentalRequests = catchAsync(async (req: AuthRequest, res) => {
  const rentals = await service.getMyRentalRequests(req.user!.id);
  res
    .status(200)
    .json({ success: true, message: "Rental requests fetched", data: rentals });
});

export const getRentalRequestById = catchAsync(async (req, res) => {
  const rental = await service.getRentalRequestById(req.params.id as string);
  res
    .status(200)
    .json({ success: true, message: "Rental request fetched", data: rental });
});

export const getRequestsForLandlord = catchAsync(
  async (req: AuthRequest, res) => {
    const rentals = await service.getRequestsForLandlord(req.user!.id);
    res
      .status(200)
      .json({ success: true, message: "Requests fetched", data: rentals });
  },
);

export const updateRequestStatus = catchAsync(async (req: AuthRequest, res) => {
  const { status } = req.body;
  if (!["APPROVED", "REJECTED"].includes(status)) {
    throw new AppError("Status must be APPROVED or REJECTED", 400);
  }
  const rental = await service.updateRequestStatus(
    req.user!.id,
    req.params.id as string,
    status,
  );
  res
    .status(200)
    .json({
      success: true,
      message: `Request ${status.toLowerCase()}`,
      data: rental,
    });
});
