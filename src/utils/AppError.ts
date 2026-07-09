export class AppError extends Error {
  statusCode: number;
  errorDetails?: any;

  constructor(message: string, statusCode: number, errorDetails?: any) {
    super(message);
    this.statusCode = statusCode;
    this.errorDetails = errorDetails;
    Error.captureStackTrace(this, this.constructor);
  }
}
