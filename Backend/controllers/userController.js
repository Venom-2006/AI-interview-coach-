const User = require("../models/user");
const jwt=  require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { sign } = require("node:crypto");

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
}

const registerUser = async (req, res) => {
    try{
        const {name,email,password}=req.body;
        if(!name||!email||!password){
            return res.status(400).json({success:false, message:"Please fill all the fields"});
        }
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({success:false, message:"User already exists"});
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        const user = await User.create({
            name,
            email,
            password:hashedPassword
        });
        res.status(201).json({
            success:true,
            data:{
                _id:user._id,
                name:user.name,
                email:user.email,
                token:generateToken(user._id)
            }
        });
    }
    catch(err){
        res.status(500).json({success:false, message:"Server error",error:err.message});
    }
}

const loginUser =async(req,res)=>{
    try{
        const{email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({success:false, message:"Please fill all the fields"});
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({success:false, message:"Invalid credentials"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({success:false, message:"Invalid credentials"});
        }
        res.status(200).json({
            success:true,
            data:{
                _id:user._id,
                name:user.name,
                email:user.email,
                token:generateToken(user._id)
            }
        })
    }
    catch(err){
        res.status(500).json({success:false, message:"Server error",error:err.message});
    }
}

const getUserProfile = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            data: req.user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile
};