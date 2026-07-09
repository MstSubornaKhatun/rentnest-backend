import { z } from "zod";

export const createPropertySchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    location: z.string().min(2),
    price: z.number().positive(),
    type: z.enum(["APARTMENT", "HOUSE", "STUDIO", "ROOM"]),
    amenities: z.array(z.string()).optional(),
    images: z.array(z.string()).optional(),
    categoryId: z.string().uuid(),
  }),
});
