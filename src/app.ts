import express, { Request, Response } from "express";
import { UserRouter } from "./app/modules/user/user.route";
import { BlogRouter } from "./app/modules/blog/blog.route";

const app = express();


app.use(express.json());


app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Prisma db connected",
  });
});


app.use("/api/v1/user", UserRouter);
app.use("/api/v1/blog", BlogRouter);

export default app;
