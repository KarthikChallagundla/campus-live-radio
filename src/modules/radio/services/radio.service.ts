import Song from "../../songs/models/song.model";
import { ApiError } from "../../../shared/errors/ApiError";
import { PlaybackState } from "../types/playbackState";
import socketService from "./socket.service";
import Playlist from "../../playlists/playlist.model";
import talkingService from "./talking.service";
import livekitService from "../../../services/livekit/livekit.service";

class RadioService {

    private state: PlaybackState = {

        playlistId:null,

        currentSongIndex:0,

        currentSong:null,

        startedAt:null,

        paused:false,

        pausedAt:0

    };

    private playbackTimer: NodeJS.Timeout | null = null;

    async getState() {

        // Radio not started
        if (!this.state.playlistId) {

            return {

                isRunning: false,

                isTalking: false

            };

        }

        const playlist = await Playlist.findById(

            this.state.playlistId

        ).populate("songs.songId");

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        const currentSong =

            playlist.songs[

                this.state.currentSongIndex

            ];

        const talkingState =

            talkingService.getTalkingState();

        return {

            isRunning: true,

            playlistId: playlist.id,

            playlistName: playlist.name,

            currentSongIndex:

                this.state.currentSongIndex,

            song: currentSong.songId,

            startedAt:

                this.state.startedAt,

            paused:

                this.state.paused,

            pausedAt:

                this.state.pausedAt,

            isTalking:

                talkingState.isTalking,

            talking:

                talkingState,

            livekit:

                talkingState.isTalking

                    ? {

                        url:

                            livekitService.getServerUrl(),

                        room:

                            "campus-radio"

                    }

                    : null

        };

    }

    private clearPlaybackTimer() {

        if (this.playbackTimer) {

            clearTimeout(this.playbackTimer);

            this.playbackTimer = null;

        }

    }

    async playSong(songId: string) {

        const song = await Song.findOne({

            _id: songId,

            isActive: true

        });

        if (!song) {

            throw new ApiError(

                404,

                "Song not found"

            );

        }

        this.state.currentSong = song.id;

        this.state.startedAt = new Date();

        this.state.paused = false;

        this.state.pausedAt = 0;

        socketService.songStarted({

            song,

            startedAt: this.state.startedAt

        })

        return {

            song,

            state: this.state

        };

    }

    async startRadio(){

        const playlist=

        await Playlist.findOne({

        isActive:true,

        channel:"main"

    }).populate("songs.songId");

    if(!playlist){

        throw new ApiError(

            404,

            "No active playlist"

        );

    }

    if(playlist.songs.length===0){

        throw new ApiError(

            400,

            "Playlist is empty"

        );

    }

    const first= playlist.songs[0];

    this.state.playlistId=playlist.id;

    this.state.currentSongIndex=0;

    this.state.currentSong=(first.songId as any)._id.toString();

    this.state.startedAt=new Date();

    this.state.paused=false;

    this.state.pausedAt=0;

    const duration = (first.songId as any).duration;

    this.startPlaybackTimer(duration);

    socketService.radioStarted({

        playlist,

        song: first.songId,

        startedAt: this.state.startedAt

    })

    return{

        playlist,

        song:first.songId,

        state:this.state

    };

    }

    async nextSong() {

        if (!this.state.playlistId) {

            throw new ApiError(

                400,

                "Radio is not running"

            );

        }

        const playlist = await Playlist.findById(

            this.state.playlistId

        ).populate("songs.songId");

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        if (playlist.songs.length === 0) {

            throw new ApiError(

                400,

                "Playlist is empty"

            );

        }

        // Move to next song
        this.state.currentSongIndex++;

        // Loop back to first song
        if (

            this.state.currentSongIndex >=

            playlist.songs.length

        ) {

            this.state.currentSongIndex = 0;

        }

        const current =

            playlist.songs[

                this.state.currentSongIndex

            ];

        const duration = (current.songId as any).duration;

        this.startPlaybackTimer(duration);

        this.state.currentSong =

            (current.songId as any)._id.toString();

        this.state.startedAt = new Date();

        this.state.paused = false;

        this.state.pausedAt = 0;

        socketService.songChanged({
            song: current.songId,

            index: this.state.currentSongIndex,

            startedAt: this.state.startedAt

        })

        return {

            song: current.songId,

            state: this.state

        };

    }

    async previousSong() {

        if (!this.state.playlistId) {

            throw new ApiError(

                400,

                "Radio is not running"

            );

        }

        const playlist = await Playlist.findById(

            this.state.playlistId

        ).populate("songs.songId");

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        if (playlist.songs.length === 0) {

            throw new ApiError(

                400,

                "Playlist is empty"

            );

        }

        this.state.currentSongIndex--;

        if (this.state.currentSongIndex < 0) {

            this.state.currentSongIndex =

                playlist.songs.length - 1;

        }

        const current =

            playlist.songs[

                this.state.currentSongIndex

            ];

        const duration =

            (current.songId as any).duration;

        this.startPlaybackTimer(

            duration

        );

        this.state.currentSong =

            (current.songId as any)._id.toString();

        this.state.startedAt = new Date();

        this.state.paused = false;

        this.state.pausedAt = 0;

        socketService.songChanged({

            song: current.songId,

            index: this.state.currentSongIndex,

            startedAt: this.state.startedAt

        })

        return {

            song: current.songId,

            state: this.state

        };

    }

    pauseRadio() {

        if (!this.state.startedAt) {

            throw new ApiError(

                400,

                "Radio is not running"

            );

        }

        if (this.state.paused) {

            throw new ApiError(

                400,

                "Radio already paused"

            );

        }

        this.state.pausedAt =

            Math.floor(

                (Date.now() -

                    this.state.startedAt.getTime()) / 1000

            );

        this.state.paused = true;

        socketService.radioPaused({

            pausedAt: this.state.pausedAt

        })

        if (this.playbackTimer) {

            clearTimeout(

                this.playbackTimer

            );

        }

        this.clearPlaybackTimer();

        return this.state;

    }

    async resumeRadio() {

        if (!this.state.startedAt) {

            throw new ApiError(

                400,

                "Radio is not running"

            );

        }

        if (!this.state.paused) {

            throw new ApiError(

                400,

                "Radio is not paused"

            );

        }

        this.state.startedAt = new Date(

            Date.now() -

            this.state.pausedAt * 1000

        );

        this.state.paused = false;

        const remaining =

            await Playlist.findById(

                this.state.playlistId

            )

            .populate("songs.songId");

        if (remaining) {

            const current =

                remaining.songs[
                    this.state.currentSongIndex
                ];

            const duration =

                (current.songId as any).duration;

            this.startPlaybackTimer(

                duration - this.state.pausedAt

            );

        }

        socketService.radioResumed({

            startedAt: this.state.startedAt

        })

        return this.state;

    }
    
    private startPlaybackTimer(duration: number) {

        this.clearPlaybackTimer();

        this.playbackTimer = setTimeout(

            async () => {

                try {

                    console.log("Song Finished");

                    await this.nextSong();

                }

                catch (error) {

                    console.error(error);

                }

            },

            duration * 1000

        );

    }

}

export default new RadioService();