const Category = require('../models/category.model');

const createCategory = (req, res) => {
    console.log(req);
    const category = new Category({
        name: req.body.name,
        description: req.body.description
    });
    
    category.save()
        .then(data => {
            res.status(201).send({
                message: "Category created successfully",
                data : data
            });
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Category."
            });
        });
}

const getAllCategories = (req, res) => {
    Category.find()
        .then(categories => {       
            res.status(200).send({
                message: "Categories retrieved successfully",
                data : categories
            });
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving categories."
            });
        });
}

const getCategoryById = (req, res) => {
    Category.findById(req.params.id)
        .then(category => {
            if(!category) {
                return res.status(404).send({
                    message: "Category not found with id " + req.params.id
                });            
            }
            res.status(200).send({
                message: "Category retrieved successfully",
                data : category
            });
        }
        ).catch(err => {
            if(err.kind === 'ObjectId') {
                return res.status(404).send({
                    message: "Category not found with id " + req.params.id
                });                
            }
            return res.status(500).send({
                message: "Error retrieving category with id " + req.params.id
            });
        });
}

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById
}
