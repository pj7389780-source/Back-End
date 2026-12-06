import userModel from "../models/register.model.js";
import bcrypt from 'bcrypt'

export const registerController = async(req, res) => {
    const {email,password,phone} = req.body;
    const user = await userModel.create({
      email,
      phone,
      hashPassword:await bcrypt.hash(password,15),
    });
    res.status(201).json({
        message:"User Registered Successfully",
        data:{
            email:user.email,
            phone:user.phone,
        }
    })
}