import dotenv from 'dotenv';
import app from './app.js';
import http from "node:http";
import { db } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
db().then(() => {
    server.listen(PORT, () => {
        console.log("Server running on port:",PORT);
    })
}).catch((err) => {
    console.error("error occured, Server shutting down\n", err);
    process.exit(1)
})  