import Link from "next/link"

export default function CTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-emerald-950 to-emerald-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-white">READY TO FIND YOUR PERFECT TRUCK?</h2>
        <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
          With over 1000 trucks in stock and nationwide shipping, we&apos;ll help you find the lifted truck of your dreams.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/inventory"
            className="bg-white text-emerald-950 hover:bg-emerald-50 font-bold py-4 px-8 rounded-lg transition-colors"
          >
            BROWSE INVENTORY
          </Link>
          <Link
            href="/financing"
            className="bg-emerald-700 text-white hover:bg-emerald-600 border border-emerald-500 font-bold py-4 px-8 rounded-lg transition-colors"
          >
            GET FINANCING
          </Link>
        </div>
      </div>
    </section>
  )
}
