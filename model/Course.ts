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
        userID: string;
        fullName: string;
        email: string;
        profile: string;
        message: string;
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

        scores: {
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
                userID: String,

                fullName: String,

                email: String,

                profile: String,

                message: String,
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