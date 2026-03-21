import express from 'express';
import 'dotenv/config';
import connectDB from './database/db.js';
import userRoute from './routes/userRoute.js'

const app = express();

const PORT = process.env.PORT || 5000;
app.use(express.json())
app.get('/', (req, res) => {
    res.send('API is running 🚀');
});
app.use('/user',userRoute);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});
