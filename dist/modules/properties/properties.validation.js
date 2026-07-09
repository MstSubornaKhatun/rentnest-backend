"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPropertySchema = void 0;
const zod_1 = require("zod");
exports.createPropertySchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(3),
        description: zod_1.z.string().min(10),
        location: zod_1.z.string().min(2),
        price: zod_1.z.number().positive(),
        type: zod_1.z.enum(["APARTMENT", "HOUSE", "STUDIO", "ROOM"]),
        amenities: zod_1.z.array(zod_1.z.string()).optional(),
        images: zod_1.z.array(zod_1.z.string()).optional(),
        categoryId: zod_1.z.string().uuid(),
    }),
});
