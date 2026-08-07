import Playlist from "./playlist.model";
import mongoose from "mongoose";
import Song from "../songs/models/song.model";
import { ApiError } from "../../shared/errors/ApiError";
import { getIO } from "../../config/socket";

class PlaylistService{

    async createPlaylist(

    data:any,

    userId:string

    ){

    return await Playlist.create({

    ...data,

    createdBy:userId

    });

    }

    async addSong(

        playlistId: string,

        songId: string

    ) {

        const playlist = await Playlist.findById(

            playlistId

        );

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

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

        const alreadyExists = playlist.songs.some(

            item =>

                item.songId.toString() === songId

        );

        if (alreadyExists) {

            throw new ApiError(

                409,

                "Song already exists in playlist"

            );

        }

        playlist.songs.push({

            songId: new mongoose.Types.ObjectId(songId),

            order: playlist.songs.length + 1

        });

        await playlist.save();

        return await Playlist.findById(

            playlistId

        ).populate(

            "songs.songId"

        );

    }

    async getPlaylistById(

        playlistId: string

    ) {

        const playlist = await Playlist.findById(

            playlistId

        )

            .populate(

                "createdBy",

                "name email"

            )

            .populate({

                path: "songs.songId",

                match: {

                    isActive: true

                }

            });

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        playlist.songs.sort(

            (a, b) => a.order - b.order

        );

        return playlist;

    }

    async removeSong(

        playlistId: string,

        songId: string

    ) {

        const playlist = await Playlist.findById(

            playlistId

        );

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        const index = playlist.songs.findIndex(

            item => item.songId.toString() === songId

        );

        if (index === -1) {

            throw new ApiError(

                404,

                "Song not found in playlist"

            );

        }

        playlist.songs.splice(index, 1);

        // Reassign order
        playlist.songs.forEach(

            (song, index) => {

                song.order = index + 1;

            }

        );

        await playlist.save();

        return await Playlist.findById(

            playlistId

        ).populate(

            "songs.songId"

        );

    }

    async reorderPlaylist(

        playlistId: string,

        songs: {

            songId: string;

            order: number;

        }[]

    ) {

        const playlist = await Playlist.findById(

            playlistId

        );

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        // Validate every song belongs to playlist
        for (const item of songs) {

            const exists = playlist.songs.some(

                song =>

                    song.songId.toString() === item.songId

            );

            if (!exists) {

                throw new ApiError(

                    400,

                    `Song ${item.songId} does not belong to this playlist`

                );

            }

        }

        playlist.songs.forEach(song => {

            const updated = songs.find(

                s =>

                    s.songId === song.songId.toString()

            );

            if (updated) {

                song.order = updated.order;

            }

        });

        playlist.songs.sort(

            (a, b) =>

                a.order - b.order

        );

        await playlist.save();

        return await Playlist.findById(

            playlistId

        )

        .populate("songs.songId");

    }

    async activatePlaylist(

        playlistId: string

    ) {

        const playlist = await Playlist.findById(

            playlistId

        );

        if (!playlist) {

            throw new ApiError(

                404,

                "Playlist not found"

            );

        }

        // Deactivate all playlists
        await Playlist.updateMany(

            {

                channel: playlist.channel

            },

            {

                isActive: false

            }

        );

        // Activate selected playlist
        playlist.isActive = true;

        await playlist.save();

        const populated = await Playlist.findById(

            playlistId

        ).populate(

            "songs.songId"

        );

        // Notify clients
        const io = getIO();

        io.emit(

            "playlistActivated",

            populated

        );

        return populated;

    }

}

export default new PlaylistService();