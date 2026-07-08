import { Router } from "express";
 import { authenticate, authorize } from "../../middlewares/auth";
 import { createRentalRequest, getMyRentalRequests, getRentalRequestById } from "./rentals.controller";

 const router = Router();
 router.use(authenticate);

 router.post("/", authorize("TENANT"), createRentalRequest);
 router.get("/", authorize("TENANT"), getMyRentalRequests);
 router.get("/:id", getRentalRequestById);

 export default router;
