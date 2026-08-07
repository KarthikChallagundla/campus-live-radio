import { Router } from "express";

import * as playlistController from "./playlist.controller";

import { authenticate } from "../../middleware/auth.middleware";

import { authorize } from "../../middleware/authorize.middleware";

import { validate } from "../../middleware/validate.middleware";

import { createPlaylistSchema, reorderPlaylistSchema } from "./playlist.validation";

import { ROLES } from "../../shared/constants/roles";

const router = Router();

router.post(

    "/",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    validate(createPlaylistSchema),

    playlistController.createPlaylist

);

router.post(

    "/:playlistId/songs",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    playlistController.addSong

);

router.get(

    "/:playlistId",

    authenticate,

    playlistController.getPlaylistById

);

router.delete(

    "/:playlistId/songs/:songId",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    playlistController.removeSong

);

router.patch(

    "/:playlistId/reorder",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    validate(

        reorderPlaylistSchema

    ),

    playlistController.reorderPlaylist

);

router.post(

    "/:playlistId/activate",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    playlistController.activatePlaylist

);

export default router;