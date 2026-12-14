import mongoose from "mongoose"

const transactionSchema = new mongoose.Schema({
    to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required: false
    },
    from: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required: false
    },
    amount: {
        type: Number,
        required: true,
        min: 1
    },
    typeOfTransaction: {
        type: String,
        enum: ["DEPOSIT", "WITHDRAWAL", "TRANSFER"],
        required: true
    },
    status: {
        type: String,
        enum: ["PENDING", "SUCCESS", "FAILED"],
        default: "PENDING"
    }
}, {
    timestamps: true
})

export default mongoose.model("Transactions", transactionSchema)