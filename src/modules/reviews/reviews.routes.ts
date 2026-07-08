import { Router } from "express";
 import { authenticate, authorize } from "../../middlewares/auth";
 import { create } from "./reviews.controller";

 const router = Router();
 router.post("/", authenticate, authorize("TENANT"), create);

 export default router;