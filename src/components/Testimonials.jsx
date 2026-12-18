import { Star, Quote } from "lucide-react"

const Testimonials = () => {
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
    <section className="py-20 px-6 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">WHAT OUR CUSTOMERS SAY</h2>
          <p className="text-xl text-gray-300">Don't just take our word for it - hear from real customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-black rounded-lg p-8 relative">
              <Quote className="h-8 w-8 text-orange-500 mb-4" />

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.text}"</p>

              <div className="border-t border-gray-800 pt-4">
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.location}</p>
                <p className="text-orange-500 text-sm font-medium mt-1">{testimonial.vehicle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-black rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Thousands of Satisfied Customers</h3>
            <p className="text-gray-400 mb-6">Experience the Lifted Trucks difference for yourself</p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
