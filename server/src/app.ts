import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import routes from "./routes/index.js"
import cp from "cookie-parser"

const app: Express = express();

// Global middleware
app.use(cors())
app.use(cp())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api",routes)

// Export the configured app instance
export default app;
 