require('dotenv').config({ quiet: true });

const express = require('express');
const app = express();

const connectDB = require('./db/connect');

const PORT = process.env.PORT || 3000;

const products_routes = require("./route/product");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World!');
}); 

app.use('/api/products', products_routes);
app.use('/api/products', products_routes);

const start = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
         console.log(`${PORT} Yes I am  onnenctedd`);
        });
    } catch (error) {
        console.log(error);
    }
};

start();