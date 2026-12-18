"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Heart, Share2, MapPin, Calendar, Gauge, Fuel, Shield, Play, Eye, MessageCircle } from "lucide-react"
import VideoPlayer from "../components/VideoPlayer"
import trucksAPI from "../api/trucksAPI"

const VehicleDetail = () => {
  const { id } = useParams()
  const [truck, setTruck] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [activeTab, setActiveTab] = useState("overview")
  const [showVideo, setShowVideo] = useState(false)
  const [relatedTrucks, setRelatedTrucks] = useState([])

  useEffect(() => {
    loadTruck()
    loadRelatedTrucks()
  }, [id])

  const loadTruck = async () => {
    setLoading(true)
    try {
      const truckData = await trucksAPI.getTruckById(Number.parseInt(id))
      setTruck(truckData)

      // Update view count
      await trucksAPI.updateTruckViews(Number.parseInt(id))
    } catch (error) {
      console.error("Error loading truck:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadRelatedTrucks = async () => {
    try {
      const related = await trucksAPI.getAllTrucks(1, 4, {
        make: truck?.make,
        sortBy: "popularity",
      })
      setRelatedTrucks(related.trucks.filter((t) => t.id !== Number.parseInt(id)))
    } catch (error) {
      console.error("Error loading related trucks:", error)
    }
  }

  const handleInquiry = async () => {
    await trucksAPI.addInquiry(Number.parseInt(id))
    alert("Inquiry sent! A dealer will contact you soon.")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading vehicle details...</p>
        </div>
      </div>
    )
  }

  if (!truck) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Vehicle Not Found</h1>
          <Link to="/inventory" className="text-orange-500 hover:underline">
            Back to Inventory
          </Link>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: "overview", name: "Overview" },
    { id: "features", name: "Features & Equipment" },
    { id: "specifications", name: "Specifications" },
    { id: "financing", name: "Financing" },
    { id: "history", name: "Vehicle History" },
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Breadcrumb */}
      <div className="bg-black py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <Link to="/inventory" className="flex items-center gap-2 text-orange-500 hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Back to Inventory
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Media Gallery */}
          <div>
            {/* Main Image/Video */}
            <div className="relative mb-4">
              {showVideo ? (
                <VideoPlayer truck={truck} onVideoLoad={() => console.log("Video loaded")} />
              ) : (
                <div className="relative">
                  <img
                    src={truck.images[currentImageIndex] || "/placeholder.svg"}
                    alt={`${truck.year} ${truck.make} ${truck.model}`}
                    className="w-full h-96 object-cover rounded-lg"
                  />
                  <button
                    onClick={() => setShowVideo(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/70 transition-colors rounded-lg"
                  >
                    <div className="bg-orange-500 rounded-full p-4">
                      <Play className="h-8 w-8 text-white fill-current" />
                    </div>
                  </button>
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    AI Generated Video Available
                  </div>
                </div>
              )}

              <div className="absolute top-4 right-4 flex gap-2">
                <button className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70">
                  <Heart className="h-5 w-5" />
                </button>
                <button className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {truck.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentImageIndex(index)
                    setShowVideo(false)
                  }}
                  className={`border-2 rounded ${
                    currentImageIndex === index && !showVideo ? "border-orange-500" : "border-gray-700"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`View ${index + 1}`}
                    className="w-full h-20 object-cover rounded"
                  />
                </button>
              ))}
              <button
                onClick={() => setShowVideo(true)}
                className={`border-2 rounded flex items-center justify-center bg-gray-800 ${
                  showVideo ? "border-orange-500" : "border-gray-700"
                }`}
              >
                <Play className="h-6 w-6 text-orange-500" />
              </button>
            </div>
          </div>

          {/* Vehicle Info */}
          <div>
            <div className="bg-black rounded-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    {truck.year} {truck.make} {truck.model}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {truck.viewCount.toLocaleString()} views
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {truck.inquiries} inquiries
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-orange-500 mb-2">{truck.price}</div>
                  <div className="text-sm text-gray-400">Stock: {truck.stockNumber}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-300">
                  <Gauge className="h-5 w-5" />
                  <span>{truck.mileage} miles</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin className="h-5 w-5" />
                  <span>{truck.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar className="h-5 w-5" />
                  <span>{truck.year}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Fuel className="h-5 w-5" />
                  <span>{truck.fuelType}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleInquiry}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg transition-colors"
                >
                  Contact Dealer
                </button>
                <button className="w-full border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-bold py-4 px-6 rounded-lg transition-colors">
                  Schedule Test Drive
                </button>
                <button className="w-full border border-gray-600 text-white hover:bg-gray-800 font-bold py-4 px-6 rounded-lg transition-colors">
                  Get Financing Quote
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-black rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Vehicle Highlights</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Condition:</span>
                  <p className="font-semibold text-green-500">{truck.condition}</p>
                </div>
                <div>
                  <span className="text-gray-400">Owner History:</span>
                  <p className="font-semibold">{truck.ownerHistory}</p>
                </div>
                <div>
                  <span className="text-gray-400">Accident History:</span>
                  <p className="font-semibold">{truck.accidentHistory}</p>
                </div>
                <div>
                  <span className="text-gray-400">Inspection Score:</span>
                  <p className="font-semibold text-green-500">{truck.inspectionScore}/100</p>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-black rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Key Features</h3>
              <div className="grid grid-cols-1 gap-2">
                {truck.keyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <div className="border-b border-gray-700">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-orange-500 text-orange-500"
                      : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === "overview" && (
              <div className="prose prose-invert max-w-none">
                <h3 className="text-2xl font-bold mb-4">Vehicle Overview</h3>
                <p className="text-gray-300 mb-6">{truck.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold mb-4">Customizations</h4>
                    <ul className="space-y-2">
                      {truck.customizations.map((customization, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-orange-500" />
                          {customization}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold mb-4">Dealer Notes</h4>
                    <p className="text-gray-300">{truck.dealerNotes}</p>
                    <div className="mt-4 space-y-2">
                      <p>
                        <strong>Last Service:</strong> {truck.lastServiceDate}
                      </p>
                      <p>
                        <strong>Warranty:</strong> {truck.warranty}
                      </p>
                      {truck.certifiedPreOwned && (
                        <p className="text-green-500">
                          <strong>Certified Pre-Owned</strong>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "features" && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Features & Equipment</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-orange-500">Standard Features</h4>
                    <ul className="space-y-1 text-gray-300">
                      {truck.features.slice(0, 8).map((feature, index) => (
                        <li key={index}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-orange-500">Performance</h4>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Engine: {truck.engine}</li>
                      <li>• Transmission: {truck.transmission}</li>
                      <li>• Drivetrain: {truck.drivetrain}</li>
                      <li>• Towing Capacity: {truck.towingCapacity.toLocaleString()} lbs</li>
                      <li>• Payload: {truck.payloadCapacity.toLocaleString()} lbs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-orange-500">Lift & Tires</h4>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Lift Kit: {truck.liftKit}</li>
                      <li>• Tire Size: {truck.tireSize}</li>
                      <li>• Tire Type: {truck.tireType}</li>
                      <li>• Bed Length: {truck.bedLength}</li>
                      <li>• Seating: {truck.seatingCapacity} passengers</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "specifications" && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Technical Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-black rounded-lg p-6">
                    <h4 className="text-lg font-bold mb-4 text-orange-500">Engine & Performance</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Engine</span>
                        <span>{truck.engine}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Transmission</span>
                        <span>{truck.transmission}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Drivetrain</span>
                        <span>{truck.drivetrain}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Fuel Type</span>
                        <span>{truck.fuelType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">MPG (City/Highway)</span>
                        <span>
                          {truck.mpg.city}/{truck.mpg.highway}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black rounded-lg p-6">
                    <h4 className="text-lg font-bold mb-4 text-orange-500">Capacity & Colors</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Towing Capacity</span>
                        <span>{truck.towingCapacity.toLocaleString()} lbs</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Payload Capacity</span>
                        <span>{truck.payloadCapacity.toLocaleString()} lbs</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Seating Capacity</span>
                        <span>{truck.seatingCapacity} passengers</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Exterior Color</span>
                        <span>{truck.exteriorColor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Interior Color</span>
                        <span>{truck.interiorColor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "financing" && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Financing Information</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-black rounded-lg p-6">
                    <h4 className="text-lg font-bold mb-4">Payment Estimate</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between text-lg">
                        <span>Vehicle Price:</span>
                        <span className="font-bold">{truck.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Monthly Payment:</span>
                        <span className="font-bold text-orange-500">${truck.financing.monthlyPayment}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Suggested Down Payment:</span>
                        <span>${truck.financing.downPayment.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated APR:</span>
                        <span>{truck.financing.interestRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Trade-in Value:</span>
                        <span>${truck.tradeInValue.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black rounded-lg p-6">
                    <h4 className="text-lg font-bold mb-4">Market Analysis</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Excellent Condition Value:</span>
                        <span>${truck.marketValue.excellent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Good Condition Value:</span>
                        <span>${truck.marketValue.good.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fair Condition Value:</span>
                        <span>${truck.marketValue.fair.toLocaleString()}</span>
                      </div>
                      <div className="mt-4 p-3 bg-green-500/20 rounded">
                        <p className="text-green-400 text-sm">
                          This vehicle is priced competitively based on current market conditions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "history" && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Vehicle History</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-black rounded-lg p-6">
                    <h4 className="text-lg font-bold mb-4">History Report</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>VIN:</span>
                        <span className="font-mono text-sm">{truck.vin}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Owner History:</span>
                        <span>{truck.ownerHistory}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Accident History:</span>
                        <span className={truck.accidentHistory === "Clean" ? "text-green-500" : "text-yellow-500"}>
                          {truck.accidentHistory}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Service Date:</span>
                        <span>{truck.lastServiceDate}</span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2">
                      <a
                        href={truck.carfaxUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded transition-colors"
                      >
                        View CARFAX Report
                      </a>
                      <a
                        href={truck.autoCheckUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded transition-colors"
                      >
                        View AutoCheck Report
                      </a>
                    </div>
                  </div>

                  <div className="bg-black rounded-lg p-6">
                    <h4 className="text-lg font-bold mb-4">Inspection Details</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Overall Score:</span>
                        <span className="font-bold text-green-500">{truck.inspectionScore}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Exterior Condition:</span>
                        <span className="text-green-500">Excellent</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Interior Condition:</span>
                        <span className="text-green-500">Excellent</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mechanical Condition:</span>
                        <span className="text-green-500">Excellent</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Date Added:</span>
                        <span>{new Date(truck.dateAdded).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Vehicles */}
        {relatedTrucks.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-8">Similar Vehicles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedTrucks.map((relatedTruck) => (
                <Link
                  key={relatedTruck.id}
                  to={`/vehicle/${relatedTruck.id}`}
                  className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={relatedTruck.images[0] || "/placeholder.svg"}
                    alt={`${relatedTruck.year} ${relatedTruck.make} ${relatedTruck.model}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="font-bold mb-2">
                      {relatedTruck.year} {relatedTruck.make} {relatedTruck.model}
                    </h4>
                    <p className="text-orange-500 font-bold">{relatedTruck.price}</p>
                    <p className="text-gray-400 text-sm">{relatedTruck.mileage} miles</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VehicleDetail
