import express from "express";
import Colors from "colors";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoute.js"
import categoryRoute from "./routes/categoryRoute.js"
import cors from 'cors';

//config dotenv
dotenv.config();

//database config
connectDB();

//rest object
const app = express();

// middleWares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

//routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/category', categoryRoute);

//rest api
app.get('/', (request, response) => {
    response.send("Welcome to my Ecommerce-app")
})

//port

const PORT = process.env.PORT || 8085;

app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`.bgCyan.white);
})