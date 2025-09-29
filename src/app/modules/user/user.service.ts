// src/modules/user/user.service.ts
import { Prisma, User } from "../../../generated/prisma";
import { envVars, prisma } from "../../config/env";
import bcrypt from "bcrypt";

const createUser = async (userData: Prisma.UserCreateInput): Promise<User> => {
    // 1. Check if user already exists by email
    const existingUser = await prisma.user.findUnique({
        where: { email: userData.email },
    });

    if (existingUser) {
        throw new Error("User with this email already exists");
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(
        userData.password,
        Number(envVars.BCRYPT_SAULT_ROUND)
    );

    // 3. Create new user with hashed password
    const newUser = await prisma.user.create({
        data: {
            ...userData,
            password: hashedPassword,
        },
    });

    return newUser;
};

// ! delete user

const deleteUser = async (userId: number): Promise<User> => {
    // Check if the user exists
    const existingUser = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!existingUser) {
        throw new Error("User not found");
    }

    // Delete the user
    const deletedUser = await prisma.user.delete({
        where: { id: userId },
    });

    return deletedUser;
};

//! get all user
type UserWithoutPassword = {
    id: number;
    email: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
};

const getAllUsers = async (): Promise<UserWithoutPassword[]> => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            name: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    return users;
};

export const UserService = {
    createUser,
    deleteUser,
    getAllUsers,
};
