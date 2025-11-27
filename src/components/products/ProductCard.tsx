import Link from 'next/link'
import { Package, ArrowRight, Clock, AlertCircle } from 'lucide-react'
import { Product } from '@/app/products/page'

interface ProductCardProps {
  product: Product
}

const priorityColors = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="card group hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-video bg-secondary-100 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-12 h-12 text-secondary-300" />
          </div>
        )}
        {/* Priority Badge */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium ${priorityColors[product.priority]}`}>
          {product.priority.charAt(0).toUpperCase() + product.priority.slice(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-secondary-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.title}
        </h3>
        <p className="text-secondary-600 text-sm mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Meta Info */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-primary-600">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-1 text-secondary-500 text-sm">
            <Clock className="w-4 h-4" />
            {formatDate(product.createdAt)}
          </div>
        </div>

        {/* Action Button */}
        <Link
          href={`/products/${product.id}`}
          className="btn-secondary w-full group/btn"
        >
          View Details
          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
