import Link from "next/link"
const CTA = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-orange-600 to-orange-500">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-white">READY TO FIND YOUR PERFECT TRUCK?</h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          With over 1000 trucks in stock and nationwide shipping, we'll help you find the lifted truck of your dreams.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/inventory"
            className="bg-black text-white hover:bg-gray-800 font-bold py-4 px-8 rounded-lg transition-colors"
          >
            BROWSE INVENTORY
          </Link>
          <Link
            to="/financing"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors"
          >
            GET FINANCING
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTA
