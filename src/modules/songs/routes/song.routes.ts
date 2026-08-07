import { Router } from "express";

import { upload } from "../../../config/multer";

import { authenticate } from "../../../middleware/auth.middleware";

import { authorize } from "../../../middleware/authorize.middleware";

import { deleteSong, getSongById, getSongs, updateSong, uploadSong } from "../controllers/song.controller";
import { ROLES } from "../../../shared/constants/roles";
import { updateSongSchema } from "../validations/songUpdate.validation";
import { validate } from "../../../middleware/validate.middleware";

const router = Router();

router.get(

    "/",

    authenticate,

    getSongs

);

router.post(

    "/",

    authenticate,

    authorize("admin", "rj"),

    upload.single("audio"),

    uploadSong

);

router.get(

    "/:id",

    authenticate,

    getSongById

);

router.patch(

    "/:id",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    validate(updateSongSchema),

    updateSong

);

router.delete(

    "/:id",

    authenticate,

    authorize(

        ROLES.ADMIN,

        ROLES.RJ

    ),

    deleteSong

);

export default router;