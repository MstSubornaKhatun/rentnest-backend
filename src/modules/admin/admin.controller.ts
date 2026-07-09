import { catchAsync } from "../../utils/catchAsync";
import * as service from "./admin.service";
import { AppError } from "../../utils/AppError";

export const getAllUsers = catchAsync(async (req, res) => {
  const users = await service.getAllUsers();
  res
    .status(200)
    .json({ success: true, message: "Users fetched", data: users });
});

export const updateUserStatus = catchAsync(async (req, res) => {
  const { status } = req.body;
  if (!["ACTIVE", "BANNED"].includes(status))
    throw new AppError("Status must be ACTIVE or BANNED", 400);
  const user = await service.updateUserStatus(req.params.id as string, status);
  res
    .status(200)
    .json({ success: true, message: "User status updated", data: user });
});

export const getAllProperties = catchAsync(async (req, res) => {
  const properties = await service.getAllProperties();
  res
    .status(200)
    .json({ success: true, message: "Properties fetched", data: properties });
});

export const getAllRentals = catchAsync(async (req, res) => {
  const rentals = await service.getAllRentals();
  res
    .status(200)
    .json({ success: true, message: "Rentals fetched", data: rentals });
});
