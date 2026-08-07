import mongoose, { Schema, Document } from "mongoose";

export interface ISong extends Document {

    title: string;

    artists: string[];

    album?: string;

    genres: string[];

    language?: string;

    duration: number;

    bitrate?: number;

    sampleRate?: number;

    mimeType: string;

    size: number;

    hash: String;

    storageUrl: string;

    storagePath: string;

    uploadedBy: mongoose.Types.ObjectId;

    playCount: number;

    likes: number;

    isActive: boolean;

}

const songSchema = new Schema<ISong>(

    {

        title: {

            type: String,

            required: true,

            trim: true

        },

        artists: {

            type: [String],

            default: []

        },

        album: String,

        genres: {

            type: [String],

            default: []

        },

        language: String,

        duration: {

            type: Number,

            required: true

        },

        bitrate: Number,

        sampleRate: Number,

        mimeType: String,

        size: Number,
        
        hash: {

            type: String,

            required: true,

            unique: true

        },
        
        storageUrl: {

            type: String,

            required: true

        },

        storagePath: {

            type: String,

            required: true

        },

        uploadedBy: {

            type: Schema.Types.ObjectId,

            ref: "User"

        },

        playCount: {

            type: Number,

            default: 0

        },

        likes: {

            type: Number,

            default: 0

        },

        isActive: {

            type: Boolean,

            default: true

        }

    },

    {

        timestamps: true

    }

);

export default mongoose.model<ISong>(

    "Song",

    songSchema

);