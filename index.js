import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import expenseRoutes from './routes/expenseRoutes.js';

dotenv.config();
console.log("MONGO_URI:", process.env.MONGO_URI);

const app = express();
app.use(cors());
app.use(express.json());

app.use("/expenses", expenseRoutes);

const PORT = 3000;

async function connectDB() {
    try {
        console.log("connecting to MDB URI: ", process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    } catch (err) {
        console.error('Mongo connection error:', err);
    }
}

connectDB();
