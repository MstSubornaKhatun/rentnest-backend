import { catchAsync } from "../../utils/catchAsync";
import * as service from "./properties.service";
import { AuthRequest } from "../../middlewares/auth";

export const getAllProperties = catchAsync(async (req, res) => {
  const result = await service.getAllProperties(req.query);
  res
    .status(200)
    .json({ success: true, message: "Properties fetched", data: result });
});

export const getPropertyById = catchAsync(async (req, res) => {
  const property = await service.getPropertyById(req.params.id as string);
  res
    .status(200)
    .json({ success: true, message: "Property fetched", data: property });
});

export const createProperty = catchAsync(async (req: AuthRequest, res) => {
  const property = await service.createProperty(req.user!.id, req.body);
  res
    .status(201)
    .json({ success: true, message: "Property created", data: property });
});

export const updateProperty = catchAsync(async (req: AuthRequest, res) => {
  const property = await service.updateProperty(
    req.user!.id,
    req.params.id as string,
    req.body,
  );
  res
    .status(200)
    .json({ success: true, message: "Property updated", data: property });
});

export const deleteProperty = catchAsync(async (req: AuthRequest, res) => {
  await service.deleteProperty(req.user!.id, req.params.id as string);
  res
    .status(200)
    .json({ success: true, message: "Property deleted", data: null });
});
