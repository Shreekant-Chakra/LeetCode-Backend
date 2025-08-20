const express = require('express');
const  problemRouter= express.Router();
const adminMiddleware = require("../middleware/adminMiddleware");
const userMiddleware = require("../middleware/userMiddleware");





// Prbolem Create 
// Problem fetch 
// Problem Update 
// Problem delete

-
// This Opeartion need admin access
problemRouter.post("/create" ,adminMiddleware, createProblem);  //new Problem creation 
problemRouter.patch("/:id" ,adminMiddleware, updateProblem); // Update a problem
problemRouter.delete("/:id" ,adminMiddleware, deleteProblem); // Delete a problem



problemRouter.get("/:id" ,userMiddleware ,  getProblemById);  // Fetch a problem
problemRouter.get("/" ,userMiddleware, getAllProblem); // fetch all the problem
problemRouter.get("/user" ,userMiddleware, solvedAllProblemByUser); // ek perticular user ne kitna problem solved kiya hai

