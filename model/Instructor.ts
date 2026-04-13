import mongoose, { Schema, Document } from "mongoose";


export interface IInstructor extends Document {
    fullName: string,
    stack: string,
    avatar: string,
}


const InstructorSchema: Schema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    stack: String,
    avatar: String,

})

export default mongoose.models.Instructor || mongoose.model<IInstructor>("Instructor", InstructorSchema);