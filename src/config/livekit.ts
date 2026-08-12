import { AccessToken } from "livekit-server-sdk";
import { env } from "./env";

export function createLiveKitToken(

    identity: string,

    room: string,

    name: string

) {

    const token = new AccessToken(

        env.LIVEKIT_API_KEY,

        env.LIVEKIT_API_SECRET,

        {

            identity,

            name

        }

    );

    token.addGrant({

        room,

        roomJoin: true,

        canPublish: true,

        canSubscribe: true

    });

    return token.toJwt();

}