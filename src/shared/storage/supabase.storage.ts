import { supabase } from "../../config/supabase";
import { env } from "../../config/env";

import {
    StorageProvider,
    UploadResult
} from "./storage.interface";

import crypto from "crypto";

class SupabaseStorage implements StorageProvider {

    async upload(

        file: Express.Multer.File,

        folder: string

    ): Promise<UploadResult> {

        const filename =

            `${crypto.randomUUID()}-${file.originalname}`;

        const filepath =

            `${folder}/${filename}`;

        const { error } =

            await supabase.storage

                .from(env.SUPABASE_BUCKET)

                .upload(

                    filepath,

                    file.buffer,

                    {

                        contentType: file.mimetype

                    }

                );

        if (error)
            throw error;

        const { data } =

            supabase.storage

                .from(env.SUPABASE_BUCKET)

                .getPublicUrl(filepath);

        return {

            url: data.publicUrl,

            path: filepath,

            size: file.size,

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