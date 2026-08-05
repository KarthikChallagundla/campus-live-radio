import bcrypt from "bcryptjs";

import User from "./auth.model";

import { RegisterDTO, LoginDTO } from "./auth.types";

import { generateToken } from "../../shared/utils/jwt";

import { ApiError } from "../../shared/errors/ApiError";

class AuthService {

    async register(data: RegisterDTO) {

        const exists = await User.findOne({
            email: data.email
        });

        if (exists) {
            throw new ApiError(
                400,
                "Email already exists"
            );
        }

        const hashedPassword =
            await bcrypt.hash(data.password, 10);

        const user = await User.create({

            name: data.name,

            email: data.email,

            password: hashedPassword

        });

        const token = generateToken(
            user.id,
            user.role
        );

        return {

            user: {

                id: user.id,

                name: user.name,

                email: user.email,

                role: user.role

            },

            token

        };

    }

    async login(data: LoginDTO) {

        const user = await User.findOne({
            email: data.email
        });

        if (!user) {

            throw new ApiError(
                401,
                "Invalid credentials"
            );

        }

        const valid = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!valid) {

            throw new ApiError(
                401,
                "Invalid credentials"
            );

        }

        const token = generateToken(
            user.id,
            user.role
        );

        return {

            user: {

                id: user.id,

                name: user.name,

                email: user.email,

                role: user.role

            },

            token

        };

    }

}

export default new AuthService();