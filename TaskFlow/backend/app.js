const express=require('express');const cors=require('cors');const mongoose=require('mongoose');
const app=express();
app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));
app.use(express.json({limit:'32kb'}));
app.get('/api/health',(req,res)=>res.status(mongoose.connection.readyState===1?200:503).json({database:mongoose.connection.readyState===1?'connected':'disconnected'}));
app.use('/api/tasks',require('./routes/tasks'));
app.use((req,res)=>res.status(404).json({message:'Endpoint not found'}));
app.use((err,req,res,next)=>{const status=err.status|| (err.name==='ValidationError'||err.name==='CastError'?400:err.name==='MongoServerSelectionError'||err.name==='MongoNetworkError'?503:500);res.status(status).json({message:status===500?'Internal server error':status===503?'Database unavailable':err.message});});
module.exports=app;
