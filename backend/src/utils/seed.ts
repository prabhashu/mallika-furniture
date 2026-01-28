import dotenv from 'dotenv'
import { connectDatabase } from '../config/database'
import { Product } from '../models/Product'

dotenv.config()

const sampleProducts = [
  {
    name: 'NMF Luxury Teak Sofa Set (3-2-1)',
    price: 185000,
    category: 'Furniture',
    subCategory: 'Living Room',
    description: 'Handcrafted solid teak box sofa set with high-density foam cushions.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
    stock: 5,
    isHot: true,
    isNew: false,
  },
  {
    name: 'Modern L-Shape Fabric Corner Sofa',
    price: 145000,
    category: 'Furniture',
    subCategory: 'Living Room',
    description: 'Contemporary L-shape design in grey linen fabric.',
    image: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&q=80&w=800',
    stock: 3,
    isHot: true,
    isNew: false,
  },
  // Add more products...
]

const seedDatabase = async () => {
  try {
    await connectDatabase()

    console.log('🌱 Seeding database...')

    // Clear existing products
    await Product.deleteMany({})
    console.log('✅ Cleared existing products')

    // Insert sample products
    await Product.insertMany(sampleProducts)
    console.log(`✅ Inserted ${sampleProducts.length} products`)

    console.log('🎉 Database seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Seed error:', error)
    process.exit(1)
  }
}

seedDatabase()