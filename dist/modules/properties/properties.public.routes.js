"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const properties_controller_1 = require("./properties.controller");
const router = (0, express_1.Router)();
router.get("/", properties_controller_1.getAllProperties);
router.get("/:id", properties_controller_1.getPropertyById);
exports.default = router;
