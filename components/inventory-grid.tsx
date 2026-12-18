import Link from "next/link"
import { MapPin, Gauge } from "lucide-react"
import { vehicles } from "@/src/data/vehicles"

export default function InventoryGrid() {
  const featuredVehicles = vehicles.slice(0, 6)

  return (
    <section className="py-16 px-6 bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">FEATURED INVENTORY</h2>
          <p className="text-gray-600 text-lg">Discover our hand-picked selection of premium lifted trucks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredVehicles.map((vehicle) => (
            <Link
              key={vehicle.id}
              href={`/inventory`}
              className="bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden hover:scale-105 transition-all duration-300 block"
            >
              <div className="relative">
                <img
                  src={vehicle.images[0] || "/placeholder.svg"}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-emerald-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {vehicle.price}
                </div>
                {vehicle.featured && (
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    FEATURED
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h3>
                <div className="flex justify-between text-gray-600 text-sm mb-4">
                  <span className="flex items-center gap-1">
                    <Gauge className="h-4 w-4" />
                    {vehicle.mileage} miles
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {vehicle.location}
                  </span>
                </div>
                <div className="mb-4">
                  <p className="text-gray-600 text-sm line-clamp-2">{vehicle.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                <span className="block w-full text-center bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-6 rounded transition-colors">
                  View Details
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/inventory"
            className="bg-emerald-950 text-white hover:bg-emerald-900 font-bold py-4 px-8 rounded-lg transition-colors inline-block"
          >
            VIEW ALL INVENTORY
          </Link>
        </div>
      </div>
    </section>
  )
}
