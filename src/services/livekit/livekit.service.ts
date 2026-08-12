import { AccessToken } from "livekit-server-sdk";
import { env } from "../../config/env";

class LiveKitService {

    private readonly ROOM = "campus-radio";

    getRoomName() {

        return this.ROOM;

    }

    getServerUrl() {

        return env.LIVEKIT_URL;

    }

    async generateToken(
        userId: string,
        name: string,
        role: string
    ) {

        const accessToken = new AccessToken(
            env.LIVEKIT_API_KEY,
            env.LIVEKIT_API_SECRET,
            {
                identity: userId,
                name
            }
        );

        accessToken.addGrant({
            roomJoin: true,
            room: this.ROOM,
            canSubscribe: true,
            canPublish:
                role === "admin" ||
                role === "rj"
        });

        const jwt = await accessToken.toJwt();

        return {
            url: this.getServerUrl(),
            room: this.getRoomName(),
            token: jwt
        };
    }

}

export default new LiveKitService();