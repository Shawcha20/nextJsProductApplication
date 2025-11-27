import { Package, Shield, Zap, Heart, Clock, Users } from 'lucide-react'

const features = [
  {
    icon: Package,
    title: 'Easy Product Management',
    description: 'Add, edit, and organize your products with our intuitive dashboard.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Your data is protected with enterprise-grade security measures.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance ensures quick load times and smooth experience.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: Heart,
    title: 'User-Friendly Design',
    description: 'Beautiful interface designed with user experience in mind.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Access your products anytime, anywhere, on any device.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together with your team to manage products efficiently.',
    color: 'bg-indigo-100 text-indigo-600',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">Why Choose ProductHub?</h2>
          <p className="section-subtitle">
            Everything you need to manage your products in one place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card p-6 md:p-8 group hover:border-primary-200 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-secondary-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
