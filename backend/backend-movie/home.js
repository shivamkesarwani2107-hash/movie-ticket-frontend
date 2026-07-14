import express from "express";
import "./mongoose.js";
const app = express();

app.get("/",(req,resp)=>{
    resp.send("home testing")
});

app.listen(4000,()=>{
    console.log("SERVER RUNNING ON PORT 4000" );
    
})