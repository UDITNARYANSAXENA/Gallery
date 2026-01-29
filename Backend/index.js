import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { ClerkExpressWithAuth } from '@clerk/clerk-sdk-node'; // Important
import connectDB from './config/db.js';
import imageRoutes from './routes/imageRoutes.js';

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174' , "https://gallery-mu-peach.vercel.app" , "https://gallery-zwt9.vercel.app/"],
  credentials: true
}));

app.use(express.json());

// Yeh middleware routes se PEHLE hona chahiye
app.use(ClerkExpressWithAuth()); 

connectDB();

app.use('/api/images', imageRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));