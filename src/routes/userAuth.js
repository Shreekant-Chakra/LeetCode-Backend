const express = require('express');
const authRouter = express.Router();
const {register , login , logout , adminRegister} = require("../controllers/userAuthent");
const adminMiddleware = require("../middleware/adminMiddleware");
const userMiddleware = require('../middleware/userMiddleware');




// Register

authRouter.post("/register"  , register);
authRouter.post("/login" , login);
authRouter.post("/logout" , userMiddleware , logout); // firts check the token is valid or not 
authRouter.post("/admin/register" , adminMiddleware ,adminRegister);
// authRouter.get("/getProfile" , getProfile);


module.exports = authRouter ;




// login
// logout
// getProfile