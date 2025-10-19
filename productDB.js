require('dotenv').config();

const connectDB = require('./db/connect');
const product = require('./models/product');

const productsJson = require('./product.json');
const start = async () => {
    try {
        await connectDB(process.env.MONGODB_URL);
        await product.deleteMany();
        await product.create(productsJson);    
        // process.exit(0);
        console.log('success');
    } catch (error) {
        console.log(error);
        // process.exit(1);
    }
};

start();

