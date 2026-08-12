import { Response } from "express";

import { AuthRequest } from "../../../middleware/auth.middleware";

import { asyncHandler } from "../../../shared/utils/asyncHandler";

import { ApiResponse } from "../../../shared/responses/ApiResponse";

import livekitService from "../../../services/livekit/livekit.service";

export const getToken = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const token =

            await livekitService.generateToken(

                req.user.id,

                req.user.name,

                req.user.role

            );

        return ApiResponse.success(

            res,

            "LiveKit token generated",

            token

        );

    }

);