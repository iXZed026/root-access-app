import mongoose, { Schema, Document } from "mongoose";

interface IUserComment {
    courseId: string;
    courseTitle: string;
    textMessages: Array<{
        message: string;
        createdAt: Date;
    }>;
}

interface ITransaction {
    items: Array<{
        courseId: string;
        title: string;
        price: number;
        courseImage:string
    }>;
    transactionAmount: number;
    status: string;
    createdAt: Date;
}

interface IUser extends Document {
    name: string,
    userName: string;
    password: string;
    email: string;
    profileImage?: string;
    walletAmount: number;
    myCourses: {
        courseId: string;
        title: string;
        price: number;
        purchaseDate: Date;
    }[];
    userAccess: "guest" | "user" | "admin" | "instructor";
    createdAt: Date;
    comments: IUserComment[];
    transactions: ITransaction[];
}

const UserSchema: Schema<IUser> = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    userName: {
        type: String,
        required: [true, "userName is required"],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "password is required"],
        minlength: [6, "password must be at least 6 characters"],
        match: [/[A-Z]/, "password must contain at least one uppercase letter"]
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "email is invalid"]
    },
    profileImage: {
        type: String,
        default: ""
    },
    walletAmount: {
        type: Number,
        default: 50,
        min: 0
    },
    myCourses: {
        type: [
            {
                courseId: {
                    type: String,
                    required: true
                },
                title: {
                    type: String,
                    required: true
                },
                price: {
                    type: Number,
                    required: true,
                    min: 0
                },
                purchaseDate: {
                    type: Date,
                    default: Date.now
                },
            }
        ],
        default: [],
    },

    userAccess: {
        type: String,
        enum: {
            values: ["guest", "user", "admin", "instructor"],
            message: "{VALUE} is not a valid access level"
        },
        default: "guest",
        required: true
    },

    transactions: {
        type: [
            {
                items: {
                    type: [
                        {
                            courseId: { type: String, required: true },
                            title: { type: String, required: true },
                            price: { type: Number, required: true },
                            courseImage: { type: String, required: true },
                        }
                    ],
                    required: true
                },
                transactionAmount: { type: Number, required: true },
                status: { type: String, required: true },
                createdAt: { type: Date, default: Date.now },
            }
        ],
        default: []
    },

    comments: {
        type: [
            {
                courseId: {
                    type: String,
                    required: true
                },
                courseTitle: {
                    type: String,
                    required: true
                },
                textMessages: {
                    type: [
                        {
                            message: {
                                type: String,
                                required: true
                            },
                            createdAt: {
                                type: Date,
                                default: Date.now
                            }
                        }
                    ],
                    default: []
                }
            }
        ],
        default: [],
    },
}, {
    timestamps: true
});

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);