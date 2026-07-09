import helmet from "helmet";
import rateLimit from "express-rate-limit";

import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import categoriesRoutes from "./modules/categories/categories.routes";
import propertiesPublicRoutes from "./modules/properties/properties.public.routes";
import propertiesLandlordRoutes from "./modules/properties/properties.landlord.routes";
import rentalsRoutes from "./modules/rentals/rentals.routes";
import rentalsLandlordRoutes from "./modules/rentals/rentals.landlord.routes";
import paymentsRoutes from "./modules/payments/payments.routes";
import reviewsRoutes from "./modules/reviews/reviews.routes";
import adminRoutes from "./modules/admin/admin.routes";
import {
  globalErrorHandler,
  notFoundHandler,
} from "./middlewares/errorHandler";
const app = express();

app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: {
      success: false,
      message: "Too many requests, please try again later",
      errorDetails: null,
    },
  }),
);

app.get("/", (req, res) => {
  res.json({ success: true, message: "RentNest API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/properties", propertiesPublicRoutes);
app.use("/api/landlord/properties", propertiesLandlordRoutes);
app.use("/api/rentals", rentalsRoutes);
app.use("/api/landlord", rentalsLandlordRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/reviews", reviewsRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
