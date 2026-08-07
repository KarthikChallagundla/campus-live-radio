import provider from "./supabase.storage";

class StorageService {

    uploadSong(file: Express.Multer.File) {

        return provider.upload(

            file,

            "music"

        );

    }

    deleteSong(path: string) {

        return provider.delete(path);

    }

}

export default new StorageService();