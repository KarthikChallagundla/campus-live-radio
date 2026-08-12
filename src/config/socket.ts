import { Server } from "socket.io";
import { Server as HttpServer } from "http";
import { authenticateSocket } from "../middleware/socketAuth.middleware";
import { AuthenticatedSocket } from "../middleware/socketAuth.middleware";

import registerRadioSocket from "../modules/radio/sockets/radio.socket";
import registerSignalingSocket from "../modules/radio/sockets/signaling.socket";

let io: Server;

export function initializeSocket(server: HttpServer) {

    io = new Server(server, {

        cors: {

            origin: "*",

            methods: [

                "GET",

                "POST",

                "PATCH",

                "DELETE"

            ]

        }

    });

    io.use(

        authenticateSocket

    )

    io.on("connection", (socket) => {

        const authSocket = socket as AuthenticatedSocket;

        registerRadioSocket(io, authSocket);

        registerSignalingSocket(io, authSocket);

    });

}

export function getIO() {

    if (!io) {

        throw new Error(

            "Socket.IO not initialized"

        );

    }

    return io;

}