const express = require('express')
const connectDB = require('./config/db')
const productRoutes = require('./routes/productRoutes')
const logger = require('./middleware/logger')
const app = express()
app.use(express.json())
app.use(logger)
app.get('/', (req, res) => {
  res.json({ message: 'Product Management API', routes: { products: '/products' } })
})
app.use('/products', productRoutes)
app.use((err, req, res, next) => {
  res.status(500).json({ message: 'Internal server error' })
})
const PORT = 9000
const startServer = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}
startServer().catch(() => process.exit(1))
