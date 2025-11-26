import express from 'express';
import connectDB from './db/connectDB.js';
import authRoutes from "./routes/auth.route.js";
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// app.get('/', (req, res) => {
//   res. send('Hello World Mf!');
// });

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));  
app.use(express.json()); 
app.use(cookieParser()); // allows us to parse incoming cookies

app.use("/api/auth", authRoutes);
app.listen(PORT, () => {
    connectDB()
  console.log(`Server is running on http://localhost:${PORT}`);
});