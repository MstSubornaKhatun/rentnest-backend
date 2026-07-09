import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import {
  createPayment,
  confirmPayment,
  getMyPayments,
  getPaymentById,
} from "./payments.controller";

const router = Router();
router.use(authenticate);

router.post("/create", authorize("TENANT"), createPayment);
router.post("/confirm", confirmPayment);
router.get("/", getMyPayments);
router.get("/:id", getPaymentById);

export default router;
