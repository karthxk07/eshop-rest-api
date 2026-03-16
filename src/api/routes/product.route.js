const productRouter = require('express').Router();
const {createProduct, getAllProducts, getProductById} = require('../controllers/product.controller');

productRouter.route('/')
    .post(createProduct)
    .get(getAllProducts);

productRouter.route('/:id')
    .get(getProductById);

module.exports = productRouter;