import { getIO } from "../../../config/socket";

class SocketService {

    radioStarted(data: any) {

        getIO().emit(
            "radioStarted",
            data
        );

    }

    songStarted(data: any){

        getIO().emit(
            "songStarted",
            data
        )
    }

    songChanged(data: any) {

        getIO().emit(
            "songChanged",
            data
        );

    }

    radioPaused(data: any) {

        getIO().emit(
            "radioPaused",
            data
        );

    }

    radioResumed(data: any) {

        getIO().emit(
            "radioResumed",
            data
        );

    }

    playlistActivated(data: any) {

        getIO().emit(
            "playlistActivated",
            data
        );

    }

    talkStarted(data: any) {

        getIO().emit(
            "talkStarted",
            data
        );

    }

    talkStopped() {

        getIO().emit(
            "talkStopped"
        );

    }

}

export default new SocketService();