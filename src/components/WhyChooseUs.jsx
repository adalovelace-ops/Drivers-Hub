import Link from "next/link"
import { Shield, Truck, Award, Users, Clock, MapPin } from "lucide-react"

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: "30+ Years Experience",
      description: "America's most trusted custom truck dealer since 1995 with thousands of satisfied customers.",
    },
    {
      icon: Truck,
      title: "1000+ Vehicles in Stock",
      description: "Largest selection of lifted trucks and SUVs with new inventory arriving daily.",
    },
    {
      icon: Award,
      title: "Quality Guarantee",
      description: "Every vehicle undergoes rigorous inspection and comes with our comprehensive warranty.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Certified technicians and sales professionals dedicated to finding your perfect truck.",
    },
    {
      icon: Clock,
      title: "Fast Financing",
      description: "Quick approval process with competitive rates and flexible terms for all credit types.",
    },
    {
      icon: MapPin,
      title: "Nationwide Shipping",
      description: "Free delivery anywhere in the continental US with white-glove service.",
    },
  ]

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">WHY CHOOSE LIFTED TRUCKS?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just a dealership - we're your partner in finding the perfect lifted truck. Here's what sets us
            apart from the competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-900 rounded-lg p-8 text-center hover:bg-gray-800 transition-colors">
              <feature.icon className="h-12 w-12 text-orange-500 mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/how-different"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors inline-block"
          >
            Learn More About Our Difference
          </Link>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
