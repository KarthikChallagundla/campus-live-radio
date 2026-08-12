import { ApiError } from "../../../shared/errors/ApiError";
import { TalkingState } from "../types/talkingState";
import socketService from "./socket.service";
import radioService from "./radio.service";
import livekitService from "../../../services/livekit/livekit.service";

class TalkingService {

    private talkingState: TalkingState = {

        isTalking: false,

        speakerId: null,

        startedAt: null

    };

    getTalkingState() {

        return this.talkingState;

    }

    async startTalking(

        speakerId: string

    ) {

        if (this.talkingState.isTalking) {

            throw new ApiError(

                400,

                "Someone is already talking"

            );

        }

        radioService.pauseRadio();

        this.talkingState = {

            isTalking: true,

            speakerId,

            startedAt: new Date()

        };

        socketService.talkStarted(

            this.talkingState

        );

        const livekit =

            livekitService.createToken(

                speakerId,

                "RJ",

                "rj"

            );

        return {

            talkingState:

                this.talkingState,

            livekit

        };

    }

    async stopTalking() {

        if (!this.talkingState.isTalking) {

            throw new ApiError(

                400,

                "Talking mode is not active"

            );

        }

        this.talkingState = {

            isTalking: false,

            speakerId: null,

            startedAt: null

        };

        await radioService.resumeRadio();

        socketService.talkStopped();

        return this.talkingState;

    }

}

export default new TalkingService();