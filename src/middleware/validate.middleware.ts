import { Request, Response, NextFunction } from 'express';
import {z, ZodType} from 'zod';

export const validate = <T>(schema: ZodType<T>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            const errors = z.flattenError(result.error);
            return res.status(400).json({ errors });
        }

        req.body = result.data as T;
        next();
    };
};