import { Router } from "express";
 import { authenticate, authorize } from "../../middlewares/auth";
 import { getRequestsForLandlord, updateRequestStatus } from "./rentals.controller";

 const router = Router();
 router.use(authenticate, authorize("LANDLORD"));

 router.get("/requests", getRequestsForLandlord);
 router.patch("/requests/:id", updateRequestStatus);

 export default router;
