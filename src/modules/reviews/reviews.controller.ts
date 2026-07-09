import { catchAsync } from "../../utils/catchAsync";
import { createReview } from "./reviews.service";
import { AuthRequest } from "../../middlewares/auth";

export const create = catchAsync(async (req: AuthRequest, res) => {
  const review = await createReview(req.user!.id, req.body);
  res
    .status(201)
    .json({ success: true, message: "Review submitted", data: review });
});
