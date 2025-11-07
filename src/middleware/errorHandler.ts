import type { Request, Response, NextFunction } from "express";
import AppError from "../errors/appError";

export default function ErrorHandler(err: AppError | Error, req: Request, res: Response, next: NextFunction) {
  const statusCode = (err instanceof AppError ? err.statusCode : undefined) || 500;
  const message = err.message || 'Internal Server Error';


  console.log('did i gert here?');

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
  });
}
