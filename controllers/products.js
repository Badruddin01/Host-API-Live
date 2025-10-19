const { Query } = require("mongoose");
const product = require("../models/product.js");

const getAllProducts = async (req, res) => {
    const { company, name } = req.query;
    const queryObject = {};

    if (company) {
        queryObject.company = company;
    }

    if (name) {
        queryObject.name = { $regex: name, $options: "i" };
    }

    const myData = await product.find(queryObject);
    res.status(200).json({ myData });
};

const getAllProductsTesting = async (req, res) => {
    const myData = await product.find(req.query);
    console.log(req.query);
    res.status(200).json({ myData });
};

module.exports = { getAllProducts, getAllProductsTesting };
