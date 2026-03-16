const mongoose = require('mongoose');
const Product = require('../models/product.model');

const createProduct = (req, res) => {
    const product = new Product({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: req.body.image
    });
    
    product.save()
        .then(data => {
            res.status(201).send({
                message: "Product created successfully",
                data : data
            });
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Product."
            });
        });
}

const getAllProducts = (req, res) => {
    Product.find()
        .populate('category')
        .then(products => {       
            res.status(200).send({
                message: "Products retrieved successfully",
                data : products
            });
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving products."
            });
        });
}

const getProductById = (req, res) => {
    Product.findById(req.params.id)
        .populate('category')
        .then(product => {
            if(!product) {
                return res.status(404).send({
                    message: "Product not found with id " + req.params.id
                });            
            }
            res.status(200).send({
                message: "Product retrieved successfully",
                data : product
            });
        }
        ).catch(err => {
            if(err.kind === 'ObjectId') {
                return res.status(404).send({
                    message: "Product not found with id " + req.params.id
                });                
            }
            return res.status(500).send({
                message: "Error retrieving product with id " + req.params.id
            });
        });
}

module.exports = {
    createProduct,
    getAllProducts,
    getProductById
}