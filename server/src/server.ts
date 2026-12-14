import dotenv from 'dotenv';
import app from './app.js';
import http from "node:http";

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
server.listen(PORT, ()=> {
    console.log(`Server running on port ${PORT}`);
})