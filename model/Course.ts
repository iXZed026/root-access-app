import mongoose, { Schema, Document } from "mongoose";


interface ICourse extends Document {
    courseName: string;
    price: number;
    off: number;
    description: string;
    category: string,
    scores: number;
    instructor: number;
    encrollUsers: Array<{
        userID: string;
        name: string,
        userName: string,
        email: string
    }>;
    videos: Array<{
        videoURL: string;
        createAt: Date;
    }>;
    comments: Array<{
        userID: string;
        name: string;
        userName: string;
        textMessage: Array<{
            message: string;
            createAT: Date;
        }>;
    }>;
}


const CourseSchema: Schema = new Schema({
    courseName: { type: String, required: true },
    price: { type: Number, default: 20 },
    off: { type: Number, default: 0 },
    description: { type: String, required: true },
    scores: { type: Number, default: 5 },
    category: {
        type: [
            {
                categoryTitle: String,
                categoryLogo: String
            }
        ],
        required: true
    },
    instructor: {
        type: [
            {
                instructorName: { type: String, required: true },
                instructorProfile: { type: String, default: "" }
            }
        ],
        required: true
    },
    videos: {
        type: [
            {
                videoURL: { type: String, required: true },
                createAt: { type: Date, default: Date.now }
            },
        ],
        default: [],
    },
    comments: {
        type: [
            {
                userID: { type: String, required: true },
                name: { type: String, required: true },
                userName: { type: String, required: true },
                textMessage: {
                    type: [
                        {
                            message: { type: String, required: true },
                            createAT: { type: Date, default: Date.now },
                        }
                    ],
                    default: []
                }
            }
        ],
        default: []
    },
    encrollUsers: {
        type: [
            {
                userID: { type: String, required: true },
                name: { type: String, required: true },
                userName: { type: String, required: true },
                email: { type: String, required: true },
            }
        ],
        default: []
    },
})

export default mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);