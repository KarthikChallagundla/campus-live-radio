import Song from "../models/song.model";
import storageService from "../../../shared/storage/storage.service";
import { extractMetadata } from "../../../shared/utils/audioMetadata";
import { ApiError } from "../../../shared/errors/ApiError";
import { generateFileHash } from "../../../shared/utils/fileHash";
import fs from 'fs';
import fsp from "fs/promises";

class SongService {

    async uploadSong(
        file: Express.Multer.File,
        language: string | undefined,
        uploadedBy: string
    ) {

        if (!file) {
            throw new ApiError(400, "Audio file is required");
        }

        // Step 1: Generate SHA-256 hash
        const hash = generateFileHash(fs.readFileSync(file.path));

        // Step 2: Check if the song already exists
        const existingSong = await Song.findOne({ hash });

        if (existingSong) {
            throw new ApiError(
                409,
                "Song already exists"
            );
        }

        // Step 3: Extract metadata
        const metadata = await extractMetadata(file.path);

        // Step 4: Upload to Supabase
        const upload = await storageService.uploadSong(file);

        // Step 5: Save song in MongoDB
        const song = await Song.create({

            title: metadata.title,

            artists: metadata.artists,

            album: metadata.album,

            genres: metadata.genres,

            language,

            duration: metadata.duration,

            bitrate: metadata.bitrate,

            sampleRate: metadata.sampleRate,

            mimeType: upload.mimeType,

            size: upload.size,

            hash,   // <-- Save hash

            storageUrl: upload.url,

            storagePath: upload.path,

            uploadedBy

        });

        await fsp.unlink(file.path);

        return song;

    }

    async getSongs(
        page = 1,
        limit = 10,
        search = "",
        genre = "",
        language = "",
        sort = "latest"
    ) {

        const filter: any = {
            isActive: true
        };

        if (search) {

            filter.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    artists: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    album: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        if (genre) {
            filter.genres = genre;
        }

        if (language) {
            filter.language = language;
        }

        const sortOption =
            sort === "popular"
                ? { playCount: -1 }
                : { createdAt: -1 };

        const total = await Song.countDocuments(filter);

        const songs = await Song.find(filter)
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(limit)
            .populate("uploadedBy", "name");

        return {
            songs,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async getSongById(id: string) {

        const song = await Song.findOne({

            _id: id,

            isActive: true

        }).populate(

            "uploadedBy",

            "name email role"

        );

        if (!song) {

            throw new ApiError(

                404,

                "Song not found"

            );

        }

        return song;

    }

    async updateSong(

        id: string,

        data: any

    ) {

        const song = await Song.findByIdAndUpdate(

            id,

            data,

            {

                new: true

            }

        );

        if (!song) {

            throw new ApiError(

                404,

                "Song not found"

            );

        }

        return song;

    }

    async deleteSong(

        id: string

    ) {

        const song = await Song.findByIdAndUpdate(

            id,

            {

                isActive:false

            },

            {

                new:true

            }

        );

        if(!song){

            throw new ApiError(

                404,

                "Song not found"

            );

        }

        return;

    }

}

export default new SongService();