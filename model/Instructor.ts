import mongoose, { Schema, Document } from "mongoose";


export interface IInstructor extends Document {
    fullName: string;
    stack: string;
    avatar: string;
    about: string;
    socials: {
        instagram?: string;
        telegram?: string;
        github?: string;
    };
}


const InstructorSchema: Schema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    stack: { type: String, required: true },
    avatar: String,
    about: { type: String, required: true },
    socials: {
        type: {
            instagram: String,
            telegram: String,
            github: String,
        }
    }
})

export default mongoose.models.Instructor || mongoose.model<IInstructor>("Instructor", InstructorSchema);