import mongoose, {

    Schema,

    Document

} from "mongoose";

export interface IPlaylist extends Document {

    name: string;

    description?: string;

    channel: string;

    songs: {

        songId: mongoose.Types.ObjectId;

        order: number;

    }[];

    isActive: boolean;

    createdBy: mongoose.Types.ObjectId;

}

const playlistSchema = new Schema<IPlaylist>(

{

    name:{

        type:String,

        required:true,

        trim:true

    },

    description:String,

    channel:{

        type:String,

        default:"main"

    },

    songs:[

        {

            songId:{

                type:Schema.Types.ObjectId,

                ref:"Song",

                required:true

            },

            order:{

                type:Number,

                required:true

            }

        }

    ],

    isActive:{

        type:Boolean,

        default:false

    },

    createdBy:{

        type:Schema.Types.ObjectId,

        ref:"User",

        required:true

    }

},

{

    timestamps:true

}

);

export default mongoose.model<IPlaylist>(

"Playlist",

playlistSchema

);