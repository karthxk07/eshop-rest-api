const categoryRouter = require('express').Router();
const {createCategory, getAllCategories, getCategoryById} = require('../controllers/category.controller');


categoryRouter.route('/')
    .post(createCategory)
    .get(getAllCategories);

categoryRouter.route('/:id')
    .get(getCategoryById);

module.exports = categoryRouter;
