import { Router } from "express";
 import { createProperty, updateProperty, deleteProperty } from "./properties.controller";
 import { authenticate, authorize } from "../../middlewares/auth";
 import { validate } from "../../middlewares/validate";
 import { createPropertySchema } from "./properties.validation";

 const router = Router();
 router.use(authenticate, authorize("LANDLORD"));

 router.post("/", validate(createPropertySchema), createProperty);
 router.put("/:id", updateProperty);
 router.delete("/:id", deleteProperty);

 export default router;
