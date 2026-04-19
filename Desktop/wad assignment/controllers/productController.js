const Product = require('../models/productModel')
const addProduct = async (req, res) => {
  const { product_id, product_name, product_price, product_description } = req.body
  if (product_id === undefined || product_name === undefined || product_price === undefined || product_description === undefined) {
    return res.status(400).json({ message: 'All fields are required' })
  }
  if (typeof product_price !== 'number' || Number.isNaN(product_price)) {
    return res.status(400).json({ message: 'Price must be a number' })
  }
  try {
    const product = new Product({ product_id, product_name, product_price, product_description })
    const savedProduct = await product.save()
    res.status(201).json({ message: 'Product added successfully', data: savedProduct })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Product ID must be unique' })
    }
    res.status(500).json({ message: 'Internal server error' })
  }
}
const getProducts = async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' })
  }
}
const updateProduct = async (req, res) => {
  const { product_name, product_price } = req.body
  if (product_name === undefined || product_price === undefined) {
    return res.status(400).json({ message: 'Product name and price are required' })
  }
  if (typeof product_price !== 'number' || Number.isNaN(product_price)) {
    return res.status(400).json({ message: 'Price must be a number' })
  }
  try {
    const product = await Product.findOne({ product_id: Number(req.params.id) })
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    product.product_name = product_name
    product.product_price = product_price
    const updatedProduct = await product.save()
    res.json(updatedProduct)
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' })
  }
}
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ product_id: Number(req.params.id) })
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' })
  }
}
module.exports = { addProduct, getProducts, updateProduct, deleteProduct }
