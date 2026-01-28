import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectDatabase } from './config/database'
import { errorHandler } from './middleware/errorHandler'

// Import routes
import authRoutes from './routes/auth'
import productRoutes from './routes/products'
import orderRoutes from './routes/orders'
import settingsRoutes from './routes/settings'
import reviewRoutes from './routes/reviews' // ✅ ADDED THIS IMPORT
import subscriptionRoutes from './routes/subscription'; // ✅ Import

// Load environment variables
dotenv.config()

// Create Express app
const app = express()

// Middleware
app.use(helmet())
app.use(cors({
  // Allow your Vite frontend (5173) and standard React (3000)
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/api/subscription', subscriptionRoutes); // ✅ Enable Route

// Health check route
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Mallika Furniture API is running',
    timestamp: new Date().toISOString(),
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/reviews', reviewRoutes) // ✅ ADDED THIS ROUTE

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

// Error handler
app.use(errorHandler)

// Start server
const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase()

    // Start listening
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`📍 API URL: http://localhost:${PORT}`)
      console.log(`🌍 Environment: ${process.env.NODE_ENV}`)
      console.log(`\n✅ Ready to accept requests!\n`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

startServer()