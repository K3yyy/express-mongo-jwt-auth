import swaggerUi from 'swagger-ui-express';
import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.routes';
import { errorHandler } from './utils/errorHandler';
import {specs} from "@/config/swagger";

export const app = express();   // ← export it

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:4000', credentials: true }));
app.use(express.json());
app.use(cookieParser());


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/health', (_, res) => res.status(200).json({ status: 'ok' }));

app.use('/api/auth', authRoutes);

app.use('*', (_, res) => res.status(404).json({ message: 'Route not found' }));

app.use(errorHandler);

