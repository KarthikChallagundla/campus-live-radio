import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";
import { ApiError } from "../shared/errors/ApiError";

export const authorize = (...roles: string[]) => {

    return (

        req: AuthRequest,

        res: Response,

        next: NextFunction

    ) => {

        if (!req.user) {

            return next(

                new ApiError(
                    401,
                    "Unauthorized"
                )

            );

        }

        if (!roles.includes(req.user.role)) {

            return next(

                new ApiError(
                    403,
                    "Forbidden"
                )

            );

        }

        next();

    };

};