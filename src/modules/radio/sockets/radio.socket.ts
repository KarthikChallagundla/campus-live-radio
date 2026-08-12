import { Server } from "socket.io";
import { AuthenticatedSocket } from "../../../middleware/socketAuth.middleware";

export default function registerRadioSocket(

    io: Server,

    socket: AuthenticatedSocket

) {

    socket.on(

        "joinRadio",

        () => {

            console.log(

                `Radio Listener: ${socket.id}`

            );

        }

    );

}