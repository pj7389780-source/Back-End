import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    hashPassword:{
        type:String,
        required:true
    }
})

const userModel = mongoose.model("Users",userSchema);
export default userModel;