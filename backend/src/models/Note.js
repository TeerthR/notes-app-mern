import mongoose from "mongoose";

const Note = mongoose.model("Note",new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        }
    },
    {timestamps: true} // mongoose adds createdAt and updatedAt
));

export default Note;