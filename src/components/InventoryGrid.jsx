import { Link } from "react-router-dom"
import { MapPin, Gauge } from "lucide-react"
import { vehicles } from "../data/vehicles"

const InventoryGrid = () => {
  const featuredVehicles = vehicles.slice(0, 6)

  return (
    <section className="py-16 px-6 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">FEATURED INVENTORY</h2>
          <p className="text-gray-400 text-lg">Discover our hand-picked selection of premium lifted trucks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredVehicles.map((vehicle) => (
            <Link
              key={vehicle.id}
              to={`/vehicle/${vehicle.id}`}
              className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={vehicle.images[0] || "/placeholder.svg"}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {vehicle.price}
                </div>
                {vehicle.featured && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    FEATURED
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h3>
                <div className="flex justify-between text-gray-400 text-sm mb-4">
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
                  <p className="text-gray-300 text-sm line-clamp-2">{vehicle.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="bg-gray-800 text-xs px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded transition-colors">
                  View Details
                </button>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/inventory"
            className="bg-white text-black hover:bg-gray-200 font-bold py-4 px-8 rounded-lg transition-colors inline-block"
          >
            VIEW ALL INVENTORY
          </Link>
        </div>
      </div>
    </section>
  )
}

export default InventoryGrid
