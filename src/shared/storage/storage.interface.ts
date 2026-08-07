export interface UploadResult {

    url: string;

    path: string;

    size: number;

    mimeType: string;

}

export interface StorageProvider {

    upload(

        file: Express.Multer.File,

        folder: string

    ): Promise<UploadResult>;

    delete(

        path: string

    ): Promise<void>;

}