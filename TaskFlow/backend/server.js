require('dotenv').config();
const mongoose=require('mongoose');
mongoose.set('bufferCommands',false);
const connect=require('./config/db');
const app=require('./app');
connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log('TaskFlow API ready'))).catch(err=>{console.error('Database connection failed:',err.name);process.exit(1);});
