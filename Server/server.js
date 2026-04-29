import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express'
import { connectDB } from './Config/db.js';

const app = express();
const port = 4000;



//Middlewares 
app.use(cors)
app.use(clerkMiddleware())
app.use(express.json({limit:"20mb"}))
app.use(express.urlencoded({limit:"20mb", extended:true}))

//DB
connectDB()


//Routes

app.get('/', (req, res)=>{
    res.send("Api Working")
});

app.listen(port, ()=>{
    console.log(`Server is started on https://localhost:${port}`);
});