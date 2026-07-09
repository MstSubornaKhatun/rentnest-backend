"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRequestStatus = exports.getRequestsForLandlord = exports.getRentalRequestById = exports.getMyRentalRequests = exports.createRentalRequest = void 0;
const catchAsync_1 = require("../../utils/catchAsync");
const service = __importStar(require("./rentals.service"));
const AppError_1 = require("../../utils/AppError");
exports.createRentalRequest = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const rental = await service.createRentalRequest(req.user.id, req.body);
    res
        .status(201)
        .json({ success: true, message: "Rental request submitted", data: rental });
});
exports.getMyRentalRequests = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const rentals = await service.getMyRentalRequests(req.user.id);
    res
        .status(200)
        .json({ success: true, message: "Rental requests fetched", data: rentals });
});
exports.getRentalRequestById = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const rental = await service.getRentalRequestById(req.params.id);
    res
        .status(200)
        .json({ success: true, message: "Rental request fetched", data: rental });
});
exports.getRequestsForLandlord = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const rentals = await service.getRequestsForLandlord(req.user.id);
    res
        .status(200)
        .json({ success: true, message: "Requests fetched", data: rentals });
});
exports.updateRequestStatus = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const { status } = req.body;
    if (!["APPROVED", "REJECTED"].includes(status)) {
        throw new AppError_1.AppError("Status must be APPROVED or REJECTED", 400);
    }
    const rental = await service.updateRequestStatus(req.user.id, req.params.id, status);
    res
        .status(200)
        .json({
        success: true,
        message: `Request ${status.toLowerCase()}`,
        data: rental,
    });
});
