import mongoose, { mongo } from "mongoose"

export const db = async() => {
        const conn = await mongoose.connect(process.env.MONGO_URI!)
        console.log(`MongoDB Connected: ${conn.connection.host}`);
}