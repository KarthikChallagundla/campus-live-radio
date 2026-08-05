import { Request, Response } from "express";

import authService from "./auth.service";

import { ApiResponse } from "../../shared/responses/ApiResponse";

import { asyncHandler } from "../../shared/utils/asyncHandler";
import { AuthRequest } from "../../middleware/auth.middleware";
import { AuthResponse } from "./auth.types";

export const register = asyncHandler(

    async (req: Request, res: Response) => {

        const data =
            await authService.register(req.body);

        return ApiResponse.success(

            res,

            "User registered successfully",

            data,

            201

        );

    }

);

export const login = asyncHandler(

    async (req: Request, res: Response) => {

        const data =
            await authService.login(req.body);

        return ApiResponse.success(

            res,

            "Login successful",

            data

        );

    }

);

export const getCurrentUser = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        return ApiResponse.success(

            res,

            "Current user fetched successfully",

            req.user

        );

    }

);

export const logout = asyncHandler(

    async (req: AuthRequest, res: AuthResponse) => {

        return ApiResponse.success(

            res,

            "Logged out successfully"

        );

    }

);