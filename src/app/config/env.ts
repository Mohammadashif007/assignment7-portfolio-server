import dotenv from "dotenv";

import { PrismaClient } from "../../generated/prisma";

dotenv.config();

interface EnvConfig {
    PORT: string;
    DATABASE_URL: string;
    NODE_ENV: "development" | "production";
    BCRYPT_SAULT_ROUND: string;
}

const loadEnvVariables = (): EnvConfig => {
    const requiresEnvVariables: string[] = [
        "PORT",
        "DATABASE_URL",
        "NODE_ENV",
        "BCRYPT_SAULT_ROUND",
    ];
    requiresEnvVariables.forEach((key) => {
        if (!process.env[key]) {
            throw new Error(`Missing required env variable ${key}`);
        }
    });
    return {
        PORT: process.env.PORT as string,
        DATABASE_URL: process.env.DATABASE_URL as string,
        NODE_ENV: process.env.NODE_ENV as "development" | "production",
        BCRYPT_SAULT_ROUND: process.env.BCRYPT_SAULT_ROUND as string,
    };
};

export const envVars = loadEnvVariables();

// ! prisma client
export const prisma = new PrismaClient();
