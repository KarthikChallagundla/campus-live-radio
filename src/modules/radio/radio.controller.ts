import { Request, Response } from "express";

import radioService from "./radio.service";

import { asyncHandler } from "../../shared/utils/asyncHandler";

import { ApiResponse } from "../../shared/responses/ApiResponse";
import { AuthRequest } from "../../middleware/auth.middleware";

export const getPlaybackState = asyncHandler(

    async(

        req,

        res

    )=>{

    return ApiResponse.success(

        res,

        "Playback state",

        radioService.getState()

    );

});

export const playSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const { songId } = req.body;

        const result =

            await radioService.playSong(

                songId

            );

        return ApiResponse.success(

            res,

            "Playback started",

            result

        );

    }

);

export const startRadio= asyncHandler(

    async(

        req:AuthRequest,

        res:Response

    )=>{

        const result=

        await radioService.startRadio();

        return ApiResponse.success(

        res,

        "Radio started",

        result

    );

});

export const nextSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const result =

            await radioService.nextSong();

        return ApiResponse.success(

            res,

            "Playing next song",

            result

        );

    }

);

export const pauseRadio = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const state =

            radioService.pauseRadio();

        return ApiResponse.success(

            res,

            "Radio paused",

            state

        );

    }

);

export const resumeRadio = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const state =

            radioService.resumeRadio();

        return ApiResponse.success(

            res,

            "Radio resumed",

            state

        );

    }

);

export const previousSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const result =

            await radioService.previousSong();

        return ApiResponse.success(

            res,

            "Playing previous song",

            result

        );

    }

);