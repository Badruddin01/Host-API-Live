const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    quantity: {
        type: Number,
        required: true,
        trim: true
    },
    rating: {
        type: Number,
        required: true,
        trim: true
    },
    reviews: {
        type: Number,
        required: true,
        trim: true
    },
    isFeatured: {
        type: Boolean,
        required: true,
        trim: true
    },
    dateCreated: {
        type: Date,
        default: Date.now
    },

    company: {
        type: String,
        required: true,
        enum: {
            values: ['apple', 'samsung', 'google', 'microsoft'],
            message: '{VALUE} is not supported'
        }
    }
}); 

module.exports = mongoose.model('Product', productSchema);