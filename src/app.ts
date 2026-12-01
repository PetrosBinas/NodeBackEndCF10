import express from "express";
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
import { setupSwagger } from "./swagger";
import cors from "cors";
import morgan from "morgan";

const app = express();
app.use(express.json());

app.use(morgan("dev"));

app.use(cors({
    origin: ['http://localhost:4200']
}));

setupSwagger(app);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

export default app;