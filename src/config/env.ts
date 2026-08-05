import dotenv from "dotenv";

dotenv.config();

export const env = {

    PORT: process.env.PORT || 5000,

    MONGODB_URI: process.env.MONGODB_URI || "",

    JWT_SECRET: process.env.JWT_SECRET || "",

    CLIENT_URL: process.env.CLIENT_URL || "",

    SUPABASE_URL: process.env.SUPABASE_URL || "",

    SUPABASE_SERVICE_ROLE_KEY:
        process.env.SUPABASE_SERVICE_ROLE_KEY || "",

    SUPABASE_BUCKET:
        process.env.SUPABASE_BUCKET || ""

};