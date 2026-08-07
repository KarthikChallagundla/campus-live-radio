import { parseFile } from "music-metadata";
import { execFile } from "child_process";
import { promisify } from "util";

const exec = promisify(execFile);

export async function extractMetadata(filePath: string) {

    // Read metadata using music-metadata
    const metadata = await parseFile(filePath, {
        duration: true
    });

    // Read technical metadata using ffprobe
    const { stdout } = await exec(
        "ffprobe",
        [
            "-v",
            "quiet",
            "-print_format",
            "json",
            "-show_format",
            "-show_streams",
            filePath
        ]
    );

    const result = JSON.parse(stdout);

    const audio = result.streams.find(
        (s: any) => s.codec_type === "audio"
    );

    return {

        title:
            metadata.common.title ||

            filePath
                .split(/[\\/]/)
                .pop()!
                .replace(/\.[^/.]+$/, ""),

        artists:
            metadata.common.artists || [],

        album:
            metadata.common.album || "",

        genres:
            metadata.common.genre || [],

        duration:
            Number(result.format.duration) || 0,

        bitrate:
            Number(result.format.bit_rate) || 0,

        sampleRate:
            Number(audio?.sample_rate) || 0

    };

}