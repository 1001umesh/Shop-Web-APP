import express from 'express';
import productRoutes from './routes/productRoutes.js';
import userRouter from './routes/userRoutes.js';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import fileUpload from 'express-fileupload';
import cookieParser from 'cookie-parser';

dotenv.config({ quiet: true });
mongoose.connect(process.env.DB_URL).then((val)=>{
  app.listen(5000, () => {
  console.log('Server is running on port 5000');
  console.log('Database Connect Successfully');
});
}).catch((err)=>{
  console.log(err);
  

});


const app = express();
app.use(cookieParser());
app.use(fileUpload({
  limits:{fieldSize:5*1024*1024}
}));

app.use(express.json());

app.get('/', (req, res) => {
  return res.status(200).json({
    message: "Welcome to backened"
  });

});

app.use('/api/products',productRoutes);
app.use('/api/users',userRouter);

 