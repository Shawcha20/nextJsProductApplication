import { Users, Target, Award, Heart } from 'lucide-react'

const values = [
  {
    icon: Users,
    title: 'Customer First',
    description: 'We prioritize our customers needs and strive to exceed their expectations.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'We continuously improve and innovate to provide the best solutions.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We are committed to delivering excellence in everything we do.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'We operate with honesty and transparency in all our dealings.',
  },
]

const team = [
  { name: 'John Smith', role: 'CEO & Founder', avatar: 'JS' },
  { name: 'Sarah Johnson', role: 'Head of Product', avatar: 'SJ' },
  { name: 'Michael Chen', role: 'Lead Developer', avatar: 'MC' },
  { name: 'Emily Davis', role: 'Design Lead', avatar: 'ED' },
]

export default function AboutPage() {
  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
            About ProductHub
          </h1>
          <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
            We're on a mission to make product management simple, efficient, and enjoyable for businesses of all sizes. 
            Since our founding, we've helped thousands of companies streamline their operations.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Our Story
              </h2>
              <p className="text-secondary-600 mb-4 leading-relaxed">
                ProductHub was born from a simple idea: managing products shouldn't be complicated. 
                Our founders, frustrated with the complexity of existing solutions, set out to build 
                something better.
              </p>
              <p className="text-secondary-600 mb-4 leading-relaxed">
                Today, ProductHub serves thousands of businesses worldwide, from small startups to 
                large enterprises. Our platform has evolved based on user feedback and our commitment 
                to continuous improvement.
              </p>
              <p className="text-secondary-600 leading-relaxed">
                We believe that great tools should be accessible to everyone, which is why we offer 
                flexible pricing and a free tier that lets you get started without any commitment.
              </p>
            </div>
            <div className="bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">5K+</div>
                  <div className="text-secondary-300">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">50K+</div>
                  <div className="text-secondary-300">Products Managed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">99.9%</div>
                  <div className="text-secondary-300">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="text-secondary-300">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card p-6 text-center hover:border-primary-200 transition-colors">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-secondary-600 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              The talented people behind ProductHub
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-semibold text-secondary-900">{member.name}</h3>
                <p className="text-sm text-secondary-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
