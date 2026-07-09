"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = void 0;
const catchAsync_1 = require("../../utils/catchAsync");
const reviews_service_1 = require("./reviews.service");
exports.create = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const review = await (0, reviews_service_1.createReview)(req.user.id, req.body);
    res
        .status(201)
        .json({ success: true, message: "Review submitted", data: review });
});
