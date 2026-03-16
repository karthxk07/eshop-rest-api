const Order = require("../models/order.model")

const submitOrder = async (req, res) => {
    try {
        const { items, shippingAddress } = req.body;
        const userId = req.user.id;

        let totalAmount = 0;
        let orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).send({
                    error: true,
                    message: "Product not found"
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).send({
                    error: true,
                    message: "Not enough stock available"
                });
            }

            totalAmount += product.price * item.quantity;
            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });

            product.stock -= item.quantity;
            await product.save();
        }

        const order = new Order({
            user: userId,
            items: orderItems,
            totalAmount,
            shippingAddress
        });

        await order.save();

        res.status(201).send({
            error: false,
            message: "Order submitted successfully",
            data: order
        });
    } catch (error) {
        res.status(500).send({
            error: true,
            message: error.message
        });
    }
}

const getOrderDetails = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).send({
                error: true,
                message: "Order not found"
            });
        }

        res.status(200).send({
            error: false,
            message: "Order details fetched successfully",
            data: order
        });
    } catch (error) {
        res.status(500).send({
            error: true,
            message: error.message
        });
    }
}

const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id });

        res.status(200).send({
            error: false,
            message: "User orders fetched successfully",
            data: orders
        });
    } catch (error) {
        res.status(500).send({
            error: true,
            message: error.message
        });
    }
}

module.exports = {
    submitOrder,
    getOrderDetails,
    getUserOrders
}