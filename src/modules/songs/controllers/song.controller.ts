import { Response } from "express";

import { AuthRequest } from "../../../middleware/auth.middleware";

import { asyncHandler } from "../../../shared/utils/asyncHandler";

import { ApiResponse } from "../../../shared/responses/ApiResponse";

import songService from "../services/song.service";
import { AuthResponse } from "@supabase/supabase-js";

export const uploadSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const song = await songService.uploadSong(

            req.file!,

            req.body.language,

            req.user.id

        );

        return ApiResponse.success(

            res,

            "Song uploaded successfully",

            song,

            201

        );

    }

);

export const getSongs = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const page =
            Number(req.query.page ?? 1);

        const limit =
            Number(req.query.limit ?? 10);

        const search =
            typeof req.query.search === "string"
                ? req.query.search
                : "";

        const genre =
            typeof req.query.genre === "string"
                ? req.query.genre
                : "";

        const language =
            typeof req.query.language === "string"
                ? req.query.language
                : "";

        const sort =
            typeof req.query.sort === "string"
                ? req.query.sort
                : "latest";

        const result =
            await songService.getSongs(
                page,
                limit,
                search,
                genre,
                language,
                sort
            );

        return ApiResponse.success(
            res,
            "Songs fetched successfully",
            result
        );

    }

);

export const getSongById = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const song =
            await songService.getSongById(
                req.params.id
            );

        return ApiResponse.success(
            res,
            "Song fetched successfully",
            song
        );

    }

);

export const updateSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const song =
            await songService.updateSong(

                req.params.id,

                req.body

            );

        return ApiResponse.success(

            res,

            "Song updated successfully",

            song

        );

    }

);

export const deleteSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        await songService.deleteSong(
            req.params.id
        );

        return ApiResponse.success(

            res,

            "Song deleted successfully"

        );

    }

);