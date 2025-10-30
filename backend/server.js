import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { dbConnection } from './database/dbConnection.js';
import { errorMiddleware } from './error/error.js';
import reservationRouter from './routes/reservationRoute.js';


const app = express();
dotenv.config();

app.use(cors({
  origin: [process.env.FRONTEND_URL],
  methods: ["POST"],
  credentials: true,
}));

app.use(express.json());
//urlencoded use for hamara pass jo hamara data hae wo kis type ka hona wala hae
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/reservation", reservationRouter);
app.use(errorMiddleware)


const PORT = process.env.PORT || 4000;

dbConnection()
  app.listen(PORT, () => {
    console.log(`Server is working on http://localhost:${PORT}`);
 
})