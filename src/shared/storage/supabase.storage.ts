import { supabase } from "../../config/supabase";
import { env } from "../../config/env";

import {
    StorageProvider,
    UploadResult
} from "./storage.interface";

import crypto from "crypto";
import fs from "fs/promises";

class SupabaseStorage implements StorageProvider {

    async upload(
        file: Express.Multer.File,
        folder: string
    ): Promise<UploadResult> {

        // Read the actual file from disk
        const fileBuffer = await fs.readFile(file.path);

        // Safety check
        if (!fileBuffer || fileBuffer.length === 0) {

            throw new Error(
                "Uploaded audio file is empty"
            );

        }

        console.log("Supabase Upload Debug:", {
            originalName: file.originalname,
            filePath: file.path,
            multerSize: file.size,
            actualSize: fileBuffer.length,
            mimeType: file.mimetype
        });

        const filename =
            `${crypto.randomUUID()}-${file.originalname}`;

        const filepath =
            `${folder}/${filename}`;

        const { error } =
            await supabase.storage
                .from(env.SUPABASE_BUCKET)
                .upload(
                    filepath,
                    fileBuffer,
                    {
                        contentType: file.mimetype,
                        upsert: false
                    }
                );

        if (error) {

            throw error;

        }

        const { data } =
            supabase.storage
                .from(env.SUPABASE_BUCKET)
                .getPublicUrl(filepath);

        // Delete temporary local file
        try {

            await fs.unlink(file.path);

        } catch (error) {

            console.warn(
                "Failed to delete temporary file:",
                error
            );

        }

        return {

            url: data.publicUrl,

            path: filepath,

            size: fileBuffer.length,

            mimeType: file.mimetype

        };

    }

    async delete(path: string) {

        const { error } =
            await supabase.storage
                .from(env.SUPABASE_BUCKET)
                .remove([path]);

        if (error)
            throw error;

    }

}

export default new SupabaseStorage();