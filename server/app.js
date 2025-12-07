import express  from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import UserRoutes from './routes/userRouter.js';


dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());

app.use('/api',UserRoutes);

const PORT = process.env.PORT || 8000;
app.listen(PORT,()=>console.log(`Server running on ${PORT}`));