import { Request, Response, NextFunction } from 'express';
import  AppError  from '../utils/error.utils.js';

export const errorHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            status: "error",
            message: err.message,
        });
    } else {
        console.error("Unexpected error:", err);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};


export const jsonErrorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if ("body" in err) {
        return res.status(400).json({
            status: "error",
            message: "Invalid JSON payload",
        });
    }
    next(err);
};
