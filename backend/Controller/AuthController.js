const User = require("../Model/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const signup = async (req,res)=>{
    try{

        const {name,email,password} = req.body;

        const userExists = await User.findOne({email});

        if(userExists){
            return res.status(400).json({message:"User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(200).json(user);

    }catch(err){
        res.status(500).json({error:err.message});
    }
}

const login = async(req,res)=>{
    try{

        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        const match = await bcrypt.compare(password,user.password);

        if(!match){
            return res.status(400).json({message:"Invalid password"});
        }

        const token = jwt.sign(
            {id:user._id},
            "SECRETKEY",
            {expiresIn:"1d"}
        );

        res.json({token,user});

    }catch(err){
        res.status(500).json({error:err.message});
    }
}

const getProfile = async (req,res)=>{
    try{

        const user = await User.findById(req.params.id).select("-password");

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json(user);

    }catch(err){
        res.status(500).json({error:err.message});
    }
}
const updateProfile = async (req,res)=>{
    try{

        const {name,email} = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            {name,email},
            {new:true}
        );

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json(user);

    }catch(err){
        res.status(500).json({error:err.message});
    }
}

module.exports = {signup,login,getProfile,updateProfile};