import { Response } from "express";

import { AuthRequest } from "../../middleware/auth.middleware";

import { asyncHandler } from "../../shared/utils/asyncHandler";

import { ApiResponse } from "../../shared/responses/ApiResponse";

import playlistService from "./playlist.service";

export const createPlaylist = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const playlist = await playlistService.createPlaylist(

            req.body,

            req.user.id

        );

        return ApiResponse.success(

            res,

            "Playlist created successfully",

            playlist,

            201

        );

    }

);

export const addSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const playlist =

            await playlistService.addSong(

                req.params.playlistId,

                req.body.songId

            );

        return ApiResponse.success(

            res,

            "Song added successfully",

            playlist

        );

    }

);

export const getPlaylistById = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const playlist =

            await playlistService.getPlaylistById(

                req.params.playlistId

            );

        return ApiResponse.success(

            res,

            "Playlist fetched successfully",

            playlist

        );

    }

);

export const removeSong = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const playlist =

            await playlistService.removeSong(

                req.params.playlistId,

                req.params.songId

            );

        return ApiResponse.success(

            res,

            "Song removed successfully",

            playlist

        );

    }

);

export const reorderPlaylist = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const playlist =

            await playlistService.reorderPlaylist(

                req.params.playlistId,

                req.body.songs

            );

        return ApiResponse.success(

            res,

            "Playlist reordered successfully",

            playlist

        );

    }

);

export const activatePlaylist = asyncHandler(

    async (

        req: AuthRequest,

        res: Response

    ) => {

        const playlist =

            await playlistService.activatePlaylist(

                req.params.playlistId

            );

        return ApiResponse.success(

            res,

            "Playlist activated successfully",

            playlist

        );

    }

);