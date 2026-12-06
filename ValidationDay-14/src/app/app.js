import express from 'express'
import connectDB from '../config/db.js';
import authRouter from '../routes/register.route.js'
const app = express();
await connectDB()
app.use(express.json())
app.use("/api/auth",authRouter)

export default app;