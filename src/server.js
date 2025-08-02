import express from "express";
import mongoose from "mongoose";
import { serverConfig } from "./config.js";
import { mainRouter } from "./routes/main.routes.js";

const app = express();
app.use(express.json())

app.use("/api", mainRouter);

async function bootstrap() {
    try {
        await mongoose.connect(process.env.dbUri)
        const {PORT} = serverConfig;
        app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
    } catch(err) {
        console.log('Database connection error', err)
    }
}
bootstrap();