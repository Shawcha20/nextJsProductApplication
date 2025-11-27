import Link from 'next/link'
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-100/50 to-transparent -z-10" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />

      <div className="container-custom">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full text-primary-700 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Discover Premium Products
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 mb-6 leading-tight">
            Your One-Stop Shop for{' '}
            <span className="text-gradient">Amazing Products</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-secondary-600 mb-8 max-w-2xl mx-auto">
            Discover, manage, and showcase your products with our modern platform. 
            Built for creators and businesses who want to stand out.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/products" className="btn-primary group">
              Browse Products
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/auth/register" className="btn-secondary">
              Get Started Free
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            <div className="flex items-center gap-2 text-secondary-500">
              <Shield className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium">Secure & Trusted</span>
            </div>
            <div className="flex items-center gap-2 text-secondary-500">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium">Fast & Reliable</span>
            </div>
            <div className="flex items-center gap-2 text-secondary-500">
              <Sparkles className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium">Premium Quality</span>
            </div>
          </div>
        </div>

        {/* Hero Image/Illustration */}
        <div className="mt-16 relative">
          <div className="bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-6 md:p-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-secondary-700 rounded-xl animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
          {/* Floating Cards */}
          <div className="absolute -top-4 -right-4 md:-right-8 w-24 md:w-32 h-24 md:h-32 bg-white rounded-xl shadow-lg p-4 hidden sm:flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-600">50+</div>
              <div className="text-xs text-secondary-500">Products</div>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 md:-left-8 w-24 md:w-32 h-24 md:h-32 bg-white rounded-xl shadow-lg p-4 hidden sm:flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-green-600">100%</div>
              <div className="text-xs text-secondary-500">Secure</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
