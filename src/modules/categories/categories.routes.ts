import { Router } from "express";
 import { getCategories, createCategory } from "./categories.controller";
 import { authenticate, authorize } from "../../middlewares/auth";

 const router = Router();

 router.get("/", getCategories);
 router.post("/", authenticate, authorize("ADMIN"), createCategory);

 export default router;
