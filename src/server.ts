import http from "http";

import app from "./app";

import { connectDatabase } from "./config/database";

import { env } from "./config/env";

async function startServer() {

    await connectDatabase();

    const server = http.createServer(app);

    server.listen(env.PORT, () => {

        console.log(`Server Running On Port ${env.PORT}`);

    });

}

startServer();