import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { notFoundMiddleware } from "./middleware/notFound.middleware";
import { errorMiddleware } from "./middleware/error.middleware";
import authRoutes from "./modules/auth";
import songRoutes from "./modules/songs";
import radioRoutes from "./modules/radio";
import playlistRoutes from "./modules/playlists";
import talkingRoutes from "./modules/radio/routes/talking.routes";
import livekitRoutes from "./modules/radio/routes/livekit.routes";

const app = express();

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/songs", songRoutes);

app.use("/api/radio", radioRoutes);

app.use("/api/playlists", playlistRoutes);

app.use("/api/talking", talkingRoutes);

app.use("/api/livekit", livekitRoutes);

app.get("/api/health", (_, res) => {
    
    res.json({

        success: true,
        
        message: "Campus Live Radio Backend Running"
        
    });

});

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;