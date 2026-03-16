const mongoose = require('mongoose')

//schema
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  image: {
    type: String,
    default: "https://via.placeholder.com/150",
    required: true
  },
  stock: {
    type: Number,
    required: true
  }
})

module.exports = mongoose.model("Product", productSchema)


