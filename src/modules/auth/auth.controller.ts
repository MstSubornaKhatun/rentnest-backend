import { Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { registerUser, loginUser, getMe } from "./auth.service";
import { AuthRequest } from "../../middlewares/auth";

export const register = catchAsync(async (req, res) => {
  const user = await registerUser(req.body);
  res
    .status(201)
    .json({ success: true, message: "Registered successfully", data: user });
});

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const result = await loginUser(email, password);
  res
    .status(200)
    .json({ success: true, message: "Login successful", data: result });
});

export const me = catchAsync(async (req: AuthRequest, res: Response) => {
  const user = await getMe(req.user!.id);
  res.status(200).json({ success: true, message: "User fetched", data: user });
});
