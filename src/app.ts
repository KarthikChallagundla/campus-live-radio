import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { notFoundMiddleware } from "./middleware/notFound.middleware";
import { errorMiddleware } from "./middleware/error.middleware";
import authRoutes from "./modules/auth";

const app = express();

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/api/health", (_, res) => {
    
    res.json({

        success: true,
        
        message: "Campus Live Radio Backend Running"
        
    });

});

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;