import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
dotenv.config();

const app = express();

app.use(express.json())
app.use(cookieParser)
app.use(cors())
app.use('/api/auth', authRouter)

const port = process.env.PORT;
app.listen(port, ()=>{
    connectDB()
    console.log(`Server is running on ${port}`)
})