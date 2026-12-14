import mongoose, { mongo } from 'mongoose';
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    dob: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
})

userSchema.index({email: 1, createdAt: -1}, {unique: true})

export default mongoose.model("User", userSchema);