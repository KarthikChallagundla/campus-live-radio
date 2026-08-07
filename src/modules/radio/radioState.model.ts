import mongoose, {

    Schema,

    Document

} from "mongoose";

export interface IRadioState extends Document {

    playlistId?: mongoose.Types.ObjectId;

    currentSong?: mongoose.Types.ObjectId;

    currentSongIndex: number;

    startedAt?: Date;

    paused: boolean;

    pausedAt: number;

    channel: string;

}

const radioStateSchema = new Schema<IRadioState>(

    {

        playlistId:{

            type:Schema.Types.ObjectId,

            ref:"Playlist"

        },

        currentSong:{

            type:Schema.Types.ObjectId,

            ref:"Song"

        },

        currentSongIndex:{

            type:Number,

            default:0

        },

        startedAt:Date,

        paused:{

            type:Boolean,

            default:false

        },

        pausedAt:{

            type:Number,

            default:0

        },

        channel:{

            type:String,

            default:"main",

            unique:true

        }

    },

    {

        timestamps:true

    }

    );

    export default mongoose.model<IRadioState>(

    "RadioState",

    radioStateSchema

);