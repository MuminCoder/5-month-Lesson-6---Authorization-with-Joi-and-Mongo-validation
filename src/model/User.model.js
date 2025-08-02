import {model, Schema} from "mongoose";
const userSchema = new Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    },
    lastname: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        trim: true,
        toLowerCase: true,
    },
    email: {
        type: String,
        required: true,
        match: [ /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i, "Email is invalid !"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "Password is required !"],
        trim: true,
        minLength: [8, "The password hast to be at least 8 characters"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "The user has to be at least 18 y.o."],

    },
    gender: {
        type: String,
        required: true,
        enum: {
            values: ["male", "female"],
            maessage: "The gender is wrong !!"
        }
    }
})

export default model("users", userSchema);