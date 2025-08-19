import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
    user?: {
        id: number
        email: string,
        role: string,
    }
}

export const AuthToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization']
    const token = (typeof authHeader === "string")
        ? authHeader.split(" ")[1]
        : undefined;

    if (!token) {
        return res.status(401).json({  // ✅ Added return
            success: false,
            error: 'Access token required. Please provide token in Authorization header'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({  // ✅ Added return
            success: false,
            error: 'Invalid or expired token'
        });
    }
}

export const RequireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user?.role !== 'Admin') {
        return res.status(403).json({  // ✅ Added return and fixed status code
            success: false,
            error: 'Admin Access Required'
        });
    }
    next();
}