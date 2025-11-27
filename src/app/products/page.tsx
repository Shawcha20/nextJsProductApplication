'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Filter, Package } from 'lucide-react'
import ProductCard from '@/components/products/ProductCard'

export interface Product {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  price: number
  priority: 'low' | 'medium' | 'high'
  imageUrl: string
  createdAt: string
}

const categories = ['All', 'Electronics', 'Audio', 'Wearables', 'Photography', 'Gaming', 'Mobile']

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`)
      if (res.ok) {
        const data = await res.json()
        setProducts(data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="pt-20 pb-16 min-h-screen bg-secondary-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-3">
            Our Products
          </h1>
          <p className="text-secondary-600 max-w-2xl mx-auto">
            Discover our collection of premium products. Browse through our catalog and find exactly what you're looking for.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-secondary-100 p-4 md:p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="input-field pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field pl-10 pr-10 appearance-none cursor-pointer min-w-[180px]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card p-4 animate-pulse">
                <div className="aspect-video bg-secondary-200 rounded-lg mb-4" />
                <div className="h-6 bg-secondary-200 rounded mb-2" />
                <div className="h-4 bg-secondary-200 rounded w-3/4 mb-4" />
                <div className="h-10 bg-secondary-200 rounded" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-secondary-700 mb-2">No Products Found</h3>
            <p className="text-secondary-500 mb-6">
              {searchQuery
                ? 'Try adjusting your search query'
                : 'Be the first to add a product!'}
            </p>
            <Link href="/products/add" className="btn-primary">
              Add Your First Product
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
