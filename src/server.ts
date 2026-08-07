import http from "http";

import app from "./app";

import { connectDatabase } from "./config/database";

import { env } from "./config/env";

import { initializeSocket } from "./config/socket";

async function startServer() {

    await connectDatabase();

    const server = http.createServer(app);

    // Initialize Socket.IO
    initializeSocket(server);

    server.listen(env.PORT, () => {

        console.log(`🚀 Server Running On Port ${env.PORT}`);

    });

}

startServer();