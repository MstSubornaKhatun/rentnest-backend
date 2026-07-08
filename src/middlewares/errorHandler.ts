import { Request, Response, NextFunction } from "express";
 import { AppError } from "../utils/AppError";

 export const globalErrorHandler = (
   err: any,
   req: Request,
   res: Response,
   next: NextFunction
 ) => {
   const statusCode = err instanceof AppError ? err.statusCode : 500;
   const message = err.message || "Something went wrong";

   res.status(statusCode).json({
 	success: false,
 	message,
 	errorDetails: err.errorDetails || err.message || null,
   });
 };

 export const notFoundHandler = (req: Request, res: Response) => {
   res.status(404).json({
 	success: false,
 	message: `Route ${req.originalUrl} not found`,
 	errorDetails: null,
   });
 };
