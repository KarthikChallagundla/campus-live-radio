import { z } from "zod";

export const createPlaylistSchema = z.object({

    name:

        z.string()

        .min(3),

    description:

        z.string()

        .optional(),

    channel:

        z.string()

        .default("main")

});

export const reorderPlaylistSchema = z.object({

    songs: z.array(

        z.object({

            songId: z.string(),

            order: z.number().min(1)

        })

    ).min(1)

});