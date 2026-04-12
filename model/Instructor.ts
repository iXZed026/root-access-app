import mongoose, { Schema, Document } from "mongoose";


interface IInstructor extends Document {
    fullName: string,
    about: string,
    avatar: string,
}


const InstructorSchema: Schema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    about: String,
    avatar: String,

})

export default mongoose.models.Instructor || mongoose.model<IInstructor>("Instructor", InstructorSchema);