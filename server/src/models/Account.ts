import mongoose from "mongoose"
import { genAccNo } from "../services/genAccNo.js"

const accountSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    accountNumber: {
        type: String,
        default: genAccNo,
        required: true,
        unique: true,
    },
    balanceInPaise: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ["FROZEN","OPEN","CLOSED"],
        default: "OPEN"
    },
    type: {
        type: String,
        enum: ["SAVINGS", "CURRENT"]
    }
},{
    timestamps: true
})

accountSchema.index({accountNumber: 1, owner: 1})

export default mongoose.model("Account", accountSchema);