import { Server } from "http";
import { PrismaClient } from "./generated/prisma";
import app from "./app";
import { envVars } from "./app/config/env";

const prisma = new PrismaClient();
let server: Server;

const startServer = async () => {
    try {
        await prisma.$connect();
        console.log("✅ Connected to database");

        // start server
        server = app.listen(envVars.PORT, () => {
            console.log(
                `🚀 Server running on http://localhost:${envVars.PORT}`
            );
        });
    } catch (error) {
        console.error("❌ Error starting server:", error);
        await prisma.$disconnect();
        process.exit(1);
    }
};

// ! unhandled rejection
process.on("unhandledRejection", (err) => {
    console.log(
        "Unhandled Rejection detected... server shutting down..☠☠",
        err
    );
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});

// ! uncaught exception
process.on("uncaughtException", (err) => {
    console.log("Uncaught exception detected... server shutting down..☠☠", err);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});

// ! SIGTERM
process.on("SIGTERM", (err) => {
    console.log("Uncaught exception detected... server shutting down..☠☠", err);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});

startServer();
