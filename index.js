//****CI/CD

//**********CI******** */
// Code is automatically built and tested

//*******CD******** */
// After successful testing, code is automatically deployed

//************CI/CD pipline flow */
// Write Code → Push to GitHub → Run Tests → Build → Deploy → Live App

//GitHub Actions is a tool that automates workflows like testing and deployment.


import express from "express";

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (req,res) =>{
    return res.json({msg: 'Hello From Server V1'});
});

app.listen(PORT, () =>{
    console.log("server running on PORT:", PORT);
});