// Import necessary modules
import express from 'express';
import { config as configDotenv } from 'dotenv';
import router from './routes/ContactRoute.js';
import errorHandler from './middleware/errorHandler.js';
import connectDB from './config/dbConnection.js';
import userRouter from './routes/UserRoutes.js';
// Load environment variables
configDotenv();

connectDB();
// Set up the Express application
const app = express();

// Take the port from environment variables
const port = process.env.PORT || 5000;

app.use(express.json()); // middleware to parse json bodies
app.use('/api/contacts', router);
app.use('/api/users', userRouter);
app.use(errorHandler);

// Run the Express app
app.listen(port, () => {
    console.log(`Server running on port http://${port}`);

}); 