import Link from 'next/link'
import { Laptop, Headphones, Watch, Camera, Gamepad, Smartphone } from 'lucide-react'

const categories = [
  {
    icon: Laptop,
    name: 'Electronics',
    count: 128,
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Headphones,
    name: 'Audio',
    count: 64,
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Watch,
    name: 'Wearables',
    count: 42,
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Camera,
    name: 'Photography',
    count: 56,
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Gamepad,
    name: 'Gaming',
    count: 89,
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Smartphone,
    name: 'Mobile',
    count: 112,
    color: 'from-cyan-500 to-cyan-600',
  },
]

export default function Categories() {
  return (
    <section className="py-16 md:py-24 bg-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">
            Explore our wide range of product categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              href="/products"
              className="group"
            >
              <div className="card p-6 text-center hover:border-primary-200 hover:-translate-y-1 transition-all duration-300">
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-secondary-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-secondary-500">
                  {category.count} items
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
