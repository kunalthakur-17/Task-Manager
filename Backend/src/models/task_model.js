import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "in-progress", "completed"],
        default: "pending",
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "low",
    },
    dueDate: {
        type: Date,
        required: true,
    },
    assignedTo: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    ],
    createdAt:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    ],
    attachments: [
        {
        type: String,
        },
    ],
    todoChecklist: [todoSchema],
    progress:{type: Number, default: 0},
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);

export default Task;