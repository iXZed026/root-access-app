import mongoose, { Schema, Document } from "mongoose";

interface ICourse extends Document {
    courseName: string;
    price: number;
    off: number;
    description: string;
    scores: number;
    courseImage: string;
    usersCount: number;

    category: string;

    instructor: string;

    videos: Array<{
        title: string;
        videoThumbnail: string;
        videoURL: string;
        createAt: Date;
    }>;

    comments: Array<{
        userId: string;
        fullName: string;
        email: string;
        profile: string;
        message: string;
        commentedAt: Date; // تغییر از date به commentedAt
    }>;

    encrollUsers: Array<{
        userID: string;
        name: string;
        userName: string;
        email: string;
    }>;
}

const CourseSchema = new Schema(
    {
        courseName: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            default: 0,
        },

        off: {
            type: Number,
            default: 0,
        },

        description: {
            type: String,
            required: true,
        },

        score: {
            type: Number,
            default: 5,
        },

        courseImage: {
            type: String,
            required: true,
        },

        usersCount: {
            type: Number,
            default: 0,
        },

        category: {
            type: String,
            required: true,
        },

        instructor: {
            type: String,
            required: true,
            default: "Unknown Instructor",
        },

        videos: [
            {
                title: String,

                videoThumbnail: String,

                videoURL: String,

                createAt: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],

        comments: [
            {
                userId: String,

                fullName: String,

                email: String,

                profile: String,

                message: String,

                commentedAt: { // تغییر از date به commentedAt
                    type: Date,
                    default: Date.now,
                }
            },
        ],

        encrollUsers: [
            {
                userID: String,
                name: String,
                userName: String,
                email: String,
            },
        ],
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.Course ||
    mongoose.model<ICourse>("Course", CourseSchema);