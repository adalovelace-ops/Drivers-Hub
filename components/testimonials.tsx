import Link from "next/link"
import { Star, Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Mike Johnson",
      location: "Dallas, TX",
      rating: 5,
      text: "Outstanding service from start to finish! The team helped me find the perfect F-250 and the financing was seamless. The truck was delivered exactly as promised.",
      vehicle: "2023 Ford F-250 Super Duty",
    },
    {
      name: "Sarah Williams",
      location: "Phoenix, AZ",
      rating: 5,
      text: "I've bought three trucks from Lifted Trucks over the years. Their quality and customer service is unmatched. They truly care about their customers.",
      vehicle: "2022 Chevrolet Silverado 2500HD",
    },
    {
      name: "David Rodriguez",
      location: "Miami, FL",
      rating: 5,
      text: "The custom lift work they did on my Ram was incredible. Professional installation and the truck performs better than I ever imagined. Highly recommend!",
      vehicle: "2023 Ram 2500 Power Wagon",
    },
  ]

  return (
    <section className="py-20 px-6 bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">WHAT OUR CUSTOMERS SAY</h2>
          <p className="text-xl text-gray-600">Don&apos;t just take our word for it - hear from real customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white border border-gray-200 shadow-sm rounded-lg p-8 relative">
              <Quote className="h-8 w-8 text-emerald-800 mb-4" />

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.location}</p>
                <p className="text-emerald-800 text-sm font-medium mt-1">{testimonial.vehicle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Thousands of Satisfied Customers</h3>
            <p className="text-gray-600 mb-6">Experience the Lifted Trucks difference for yourself</p>
            <Link
              href="/inventory"
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-8 rounded-lg transition-colors inline-block"
            >
              Start Your Journey Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
