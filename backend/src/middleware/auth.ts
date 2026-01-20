import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../data/users";

const SECRET_KEY = process.env.JWT_SECRET || "default_secret";

export interface AuthRequest extends Request {
    user?: User;
}

export const authenticate = (
    req: AuthRequest,
    res: Response,
    next: NextFunction,
) => {
    const token = req.cookies.token;

    if (!token) {
        res.status(401).json({ error: "Unauthorized: No token provided" });
        return;
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY) as User;
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ error: "Unauthorized: Invalid token" });
    }
};
