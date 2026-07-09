"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const categories_controller_1 = require("./categories.controller");
const auth_1 = require("../../middlewares/auth");
const router = (0, express_1.Router)();
router.get("/", categories_controller_1.getCategories);
router.post("/", auth_1.authenticate, (0, auth_1.authorize)("ADMIN"), categories_controller_1.createCategory);
exports.default = router;
