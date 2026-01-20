// src/server.ts    (new file)
import 'dotenv/config';
import mongoose from 'mongoose';
import { app } from './app';

const PORT = process.env.PORT || 4000;

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI!);
        console.log('MongoDB connected');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Startup failed:', err);
        process.exit(1);
    }
};

start();