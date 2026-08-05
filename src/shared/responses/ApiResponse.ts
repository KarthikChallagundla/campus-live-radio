export class ApiResponse {

    static success(
        res: any,
        message: string,
        data: any = null,
        statusCode = 200
    ) {

        return res.status(statusCode).json({

            success: true,

            message,

            data

        });

    }

    static error(
        res: any,
        message: string,
        statusCode = 500
    ) {

        return res.status(statusCode).json({

            success: false,

            message

        });

    }

}