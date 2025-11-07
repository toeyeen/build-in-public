import express from 'express';
import ErrorHandler from './middleware/errorHandler';


// Setup express app
const app = express();



app.use(ErrorHandler)



// Export the app for use in other files
export default app;
