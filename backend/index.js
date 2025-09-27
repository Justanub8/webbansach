import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import booksRoute from './routes/bookRoute.js';
import accountRoute from './routes/accountRoute.js';
import categoryRoute from './routes/categoryRoute.js';
import authenticateRoute from './routes/authenticateRoute.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import employeeRoute from './routes/employeeRoute.js';


dotenv.config();  

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  '/uploads',
  express.static(path.join(process.cwd(), 'uploads'))
);
app.use(cors({
  origin: 'http://localhost:5173',  
  credentials: true,
}));

app.get('/', (request, response) => {
  console.log('Request received:', request.url);  
  return response.status(200).send('Nothing here to see man');
});

app.use('/books', booksRoute);
app.use('/accounts', accountRoute);
app.use('/categorys', categoryRoute);
app.use('/login', authenticateRoute);
app.use('/employees', employeeRoute);


mongoose
  .connect(process.env.MONGO_URI)  
  .then(() => {
    console.log('App connected to database');
    
    app.listen(process.env.PORT || 5555, () => {  
      console.log(`App is listening to port: ${process.env.PORT || 5555}`);
      console.log(`JWT Secret: ${process.env.JWT_SECRET}`);
      console.log(`MongoDB URI: ${process.env.MONGO_URI}`);  
    });
  })
  .catch((error) => {
    console.error('Error connecting to the database:', error);  
  });
