import express, { Request, Response } from "express";

const app = express();

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        message: "Prisma db connected",
    });
});

export default app;
