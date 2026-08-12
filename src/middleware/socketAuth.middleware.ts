import { Socket } from "socket.io";
import jwt from "jsonwebtoken";

import { env } from "../config/env";

export interface SocketUser {

    id: string;

    role: string;

    iat?: number;

    exp?: number;

}

export interface AuthenticatedSocket extends Socket {

    user: SocketUser;

}

export function authenticateSocket(

    socket: Socket,

    next: (err?: Error) => void

) {

    try {

        const token = socket.handshake.auth.token;

        if (!token) {

            return next(

                new Error("Authentication required")

            );

        }

        const decoded = jwt.verify(

            token,

            env.JWT_SECRET

        ) as SocketUser;

        (socket as AuthenticatedSocket).user = decoded;

        next();

    }

    catch {

        next(

            new Error("Invalid token")

        );

    }

}