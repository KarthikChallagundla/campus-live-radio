import { z } from "zod";

export const uploadSongSchema = z.object({

    language: z.string().optional()

});