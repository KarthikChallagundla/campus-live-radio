import { Response } from "express";

import { asyncHandler } from "../../../shared/utils/asyncHandler";

import { ApiResponse } from "../../../shared/responses/ApiResponse";

import { AuthRequest } from "../../../middleware/auth.middleware";

import talkingService from "../services/talking.service";

export const startTalking = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const state =

            await talkingService.startTalking(

                req.user.id

            );

        return ApiResponse.success(

            res,

            "Talking mode started",

            state

        );

    }

);

export const stopTalking = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const state =

            await talkingService.stopTalking();

        return ApiResponse.success(

            res,

            "Talking mode stopped",

            state

        );

    }

);

export const getTalkingState = asyncHandler(

    async (

        req,

        res: Response

    ) => {

        return ApiResponse.success(

            res,

            "Talking state",

            talkingService.getTalkingState()

        );

    }

);