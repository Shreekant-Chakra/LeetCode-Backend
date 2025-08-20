const redisClient = require("../config/redis");
const User = require("../models/user");
const validate = require("../utils/validator");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



const register = async(req , res)=>{
    try{

        // validate the data:
        validate(req.body);

        const {firstName , emailId , password} = req.body;

        req.body.password = await bcrypt.hash(password , 10);
        req.body.role = "user";


        const user = await User.create(req.body);

        const token = jwt.sign({_id:user._id , emailId:emailId , role:'user'} , process.env.JWT_KEY ,{expiresIn:60*60});

        res.cookie("token" , token , {maxAge:60*60*1000});
        res.status(201).send("User Regitered Successfully");
           
    }
    catch(err){
        res.status(400).send("Error:"+err);
        
    }

}


const login = async(req , res)=>{
    try{
        
        const {emailId , password} = req.body;
        

        if((!emailId) || (!password))
            throw new Error("Invalid Credentils");

        const user = await User.findOne({emailId});
        if(!user) throw new Error("Invalid Credentils");

        const match = await bcrypt.compare(password , user.password);

        if(!match)
            throw new error("Invalid Credentials");


        const token = jwt.sign({_id:user._id , emailId:emailId , role:user.role} , process.env.JWT_KEY ,{expiresIn:60*60});
        res.cookie("token" , token , {maxAge:60*60*1000});
        res.status(200).send("User Login Successfully");

    }
    catch(err){
        res.status(401).send("Error:"+err);
    }

}


const logout = async(req , res)=>{
    try{

        const {token} = req.cookies;
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}` , "blocked");
        await redisClient.expireAt(`token:${token}` , payload.exp);

        
        // token ko add kardunga apn redis ka block list mai jab tak uska time khatam nehi hua hai
        res.cookie("token" , null , {expires: new Date(Date.now())} );
        res.send("Logged Out Successfully");

    }
    catch(err){
        res.status(503).send("Error:"+err);

    }
}


const adminRegister = async (req , res)=>{
     try{

        // validate the data:
        validate(req.body);

        const {firstName , emailId , password} = req.body;

        req.body.password = await bcrypt.hash(password , 10);
        // req.body.role = "admin";


        const user = await User.create(req.body);

        const token = jwt.sign({_id:user._id , emailId:emailId , role:user.role} , process.env.JWT_KEY ,{expiresIn:60*60});

        res.cookie("token" , token , {maxAge:60*60*1000});
        res.status(201).send("User Regitered Successfully");
           
    }
    catch(err){
        res.status(400).send("Error:"+err);
        
    }

}


module.exports = {register , login , logout , adminRegister};