import { Server } from "socket.io";

import signalingService from "../services/signaling.service";

import { AuthenticatedSocket } from "../../../middleware/socketAuth.middleware";

export default function registerSignalingSocket(

    io: Server,

    socket: AuthenticatedSocket

) {

    socket.on("joinSignaling", () => {

        signalingService.addPeer(

            socket.id,

            socket.user.id,

            socket.user.role

        );

        if (

            socket.user.role === "admin" ||

            socket.user.role === "rj"

        ) {

            socket.join("radio-rj");

        } else {

            socket.join("radio-listeners");

        }

        io.to("radio-rj").emit(

            "listenerJoined",

            {

                socketId: socket.id,

                userId: socket.user.id

            }

        );

        console.log(

            `${socket.user.role} joined signaling`

        );

    });

    socket.on(

        "offer",

        data => {

            io.to("radio-listeners").emit(

                "offer",

                {

                    from: socket.id,

                    offer: data.offer

                }

            );

        }

    );

    socket.on(

        "answer",

        data => {

            io.to(

                data.to

            ).emit(

                "answer",

                {

                    from: socket.id,

                    answer: data.answer

                }

            );

        }

    );

    socket.on(

        "iceCandidate",

        data => {

            io.to(

                data.to

            ).emit(

                "iceCandidate",

                {

                    from: socket.id,

                    candidate: data.candidate

                }

            );

        }

    );

    socket.on("disconnect", () => {

        signalingService.removePeer(socket.id);

        io.to("radio-rj").emit(

            "listenerLeft",

            {

                socketId: socket.id

            }

        );

    });

}