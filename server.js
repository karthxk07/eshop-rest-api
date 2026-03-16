const express = require('express')
const app = express();
const colors = require('colors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const { protect } = require('./src/middleware/auth.middleware');

//load env vars
dotenv.config({ path: './src/config/config.env' })

//connect to database
connectDB();


//add middleware
app.use(express.json());
app.use(cors());

//add routes
const categoryRoutes = require('./src/api/routes/category.route');
const productRoutes = require('./src/api/routes/product.route');
const authRoutes = require('./src/api/routes/auth.route');
const orderRoutes = require('./src/api/routes/order.route');

app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);




//start the server
app.listen(process.env.PORT, () => {
  console.log(`server started at port ${process.env.PORT}.`.yellow.bold);
})
