const express=require('express');
const app=express();
const dotenv=require('dotenv');
const path=require('path');
const cors=require('cors');
const connectdb=require('./config/connectdb');
dotenv.config({path: path.join(__dirname, 'config', 'config.env')})

const products =require('./routes/product');
const orders =require('./routes/order');

connectdb();

app.use(express.json());
app.use(cors());
app.use('/api/v1/',products);
app.use('/api/v1/order',orders);


app.listen(process.env.PORT, () => {
    console.log(`Server listening to port ${process.env.PORT}  in ${process.env.NODE_ENV} `)
})