import mongoose, { Schema, Document } from "mongoose";
import { ROLES } from "../../shared/constants/roles";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "admin" | "rj" | "student";
    avatar?: string;
    createdAt: Date;
}

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: Object.values(ROLES),
            default: ROLES.STUDENT
        },

        avatar: {
            type: String
        }

    },
    {
        timestamps: true
    }
);

export default mongoose.model<IUser>(
    "User",
    userSchema
);