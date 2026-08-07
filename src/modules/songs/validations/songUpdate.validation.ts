import { z } from "zod";

export const updateSongSchema = z.object({

    title: z.string().optional(),

    artists: z.array(

        z.string()

    ).optional(),

    album: z.string().optional(),

    genres: z.array(

        z.string()

    ).optional(),

    language: z.string().optional()

});