'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Package, Clock, Tag, AlertCircle } from 'lucide-react'
import { Product } from '@/app/products/page'

const priorityColors = {
  low: 'bg-green-100 text-green-700 border-green-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-red-100 text-red-700 border-red-200',
}

interface ProductDetailsClientProps {
  id: string
}

export default function ProductDetailsClient({ id }: ProductDetailsClientProps) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchProduct()
    }
  }, [id])

  const fetchProduct = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`)
      if (res.ok) {
        const data = await res.json()
        setProduct(data)
      } else {
        router.push('/products')
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      router.push('/products')
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  if (isLoading) {
    return (
      <div className="pt-20 pb-16 min-h-screen bg-secondary-50">
        <div className="container-custom py-8">
          <div className="animate-pulse">
            <div className="h-8 w-32 bg-secondary-200 rounded mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-video bg-secondary-200 rounded-xl" />
              <div className="space-y-4">
                <div className="h-10 bg-secondary-200 rounded" />
                <div className="h-6 bg-secondary-200 rounded w-1/2" />
                <div className="h-32 bg-secondary-200 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return null
  }

  return (
    <div className="pt-20 pb-16 min-h-screen bg-secondary-50">
      <div className="container-custom py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-secondary-600 hover:text-primary-600 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </button>

        {/* Product Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-secondary-100 overflow-hidden">
          {/* Banner Image */}
          <div className="relative h-64 md:h-96 bg-secondary-100">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-24 h-24 text-secondary-300" />
              </div>
            )}
            {/* Price Badge */}
            <div className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-xl shadow-lg">
              <span className="text-2xl font-bold text-primary-600">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 lg:p-10">
            {/* Title & Priority */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-900">
                {product.title}
              </h1>
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${priorityColors[product.priority]}`}>
                <AlertCircle className="w-4 h-4" />
                {product.priority.charAt(0).toUpperCase() + product.priority.slice(1)} Priority
              </span>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-secondary-100">
              <div className="flex items-center gap-2 text-secondary-600">
                <Clock className="w-5 h-5 text-secondary-400" />
                <span>Added on {formatDate(product.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-600">
                <Tag className="w-5 h-5 text-secondary-400" />
                <span>Price: ${product.price.toFixed(2)}</span>
              </div>
            </div>

            {/* Short Description */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-secondary-900 mb-3">Overview</h2>
              <p className="text-secondary-600 text-lg leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Full Description */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-secondary-900 mb-3">Description</h2>
              <div className="prose prose-secondary max-w-none">
                <p className="text-secondary-600 leading-relaxed whitespace-pre-wrap">
                  {product.fullDescription}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-secondary-100">
              <Link href="/products" className="btn-primary flex-1 text-center">
                Browse More Products
              </Link>
              <button
                onClick={() => router.back()}
                className="btn-outline flex-1"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
