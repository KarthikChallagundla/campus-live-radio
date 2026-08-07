export interface PlaybackState {

    playlistId: string | null;

    currentSongIndex: number;

    currentSong: string | null;

    startedAt: Date | null;

    paused: boolean;

    pausedAt: number;

}