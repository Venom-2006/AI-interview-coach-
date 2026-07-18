const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        role: {
            type: String,
            required: true,
        },

        questions: [
            {
                question: {
                    type: String,
                    required: true,
                },

                topic: {
                    type: String,
                },

                difficulty: {
                    type: String,
                },

                answer: {
                    type: String,
                    default: "",
                },

                feedback: {
                    type: String,
                    default: "",
                },

                score: {
                    type: Number,
                    default: 0,
                }
            }
        ],

        totalScore: {
            type: Number,
            default: 0,
        }
    },
    {
        timestamps:true,
    }
);


module.exports = mongoose.model("Interview", interviewSchema);