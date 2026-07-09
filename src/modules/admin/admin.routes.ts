import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import {
  getAllUsers,
  updateUserStatus,
  getAllProperties,
  getAllRentals,
} from "./admin.controller";

const router = Router();
router.use(authenticate, authorize("ADMIN"));

router.get("/users", getAllUsers);
router.patch("/users/:id", updateUserStatus);
router.get("/properties", getAllProperties);
router.get("/rentals", getAllRentals);

export default router;
