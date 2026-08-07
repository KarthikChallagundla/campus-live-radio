import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import User from "../modules/auth/auth.model";
import { ApiError } from "../shared/errors/ApiError";

export interface AuthRequest extends Request {
    user?: any;
    file?: Express.Multer.File;
}

export const authenticate = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {

            throw new ApiError(401, "Access token missing");

        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            env.JWT_SECRET
        ) as JwtPayload;

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {

            throw new ApiError(401, "User not found");

        }

        req.user = user;

        next();

    }

    catch (error) {

        next(error);

    }

};