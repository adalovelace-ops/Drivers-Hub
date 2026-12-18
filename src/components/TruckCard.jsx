"use client"

import { Link } from "react-router-dom"
import { MapPin, Gauge, Calendar, Eye, Heart, Share2 } from "lucide-react"
import { useState } from "react"

const TruckCard = ({ truck, onViewUpdate }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [viewCount, setViewCount] = useState(truck.viewCount)

  const handleCardClick = () => {
    setViewCount((prev) => prev + 1)
    if (onViewUpdate) {
      onViewUpdate(truck.id)
    }
  }

  const handleLike = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  const handleShare = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (navigator.share) {
      navigator.share({
        title: `${truck.year} ${truck.make} ${truck.model}`,
        text: truck.description,
        url: window.location.origin + `/vehicle/${truck.id}`,
      })
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.origin + `/vehicle/${truck.id}`)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <Link
      to={`/vehicle/${truck.id}`}
      onClick={handleCardClick}
      className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group"
    >
      <div className="relative">
        <img
          src={truck.images[0] || "/placeholder.svg"}
          alt={`${truck.year} ${truck.make} ${truck.model}`}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
          {truck.price}
        </div>

        {/* Featured Badge */}
        {truck.featured && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            FEATURED
          </div>
        )}

        {/* Condition Badge */}
        <div className="absolute bottom-4 left-4 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
          {truck.condition}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-16 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleLike}
            className={`p-2 rounded-full ${isLiked ? "bg-red-500" : "bg-black/50"} text-white hover:bg-red-500 transition-colors`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-black/50 text-white hover:bg-blue-500 transition-colors"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        {/* View Count */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/50 text-white px-2 py-1 rounded text-xs">
          <Eye className="h-3 w-3" />
          {viewCount.toLocaleString()}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">
          {truck.year} {truck.make} {truck.model}
        </h3>

        <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-4">
          <span className="flex items-center gap-1">
            <Gauge className="h-4 w-4" />
            {truck.mileage} miles
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {truck.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {truck.year}
          </span>
        </div>

        {/* Key Features */}
        <div className="mb-4">
          <p className="text-gray-300 text-sm line-clamp-2 mb-2">{truck.description}</p>
          <div className="flex flex-wrap gap-1">
            {truck.keyFeatures.slice(0, 2).map((feature, index) => (
              <span key={index} className="bg-orange-500/20 text-orange-400 text-xs px-2 py-1 rounded">
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 mb-4">
          <div>Engine: {truck.engine.split(" ").slice(0, 2).join(" ")}</div>
          <div>Fuel: {truck.fuelType}</div>
          <div>Lift: {truck.liftKit}</div>
          <div>Tires: {truck.tireSize}</div>
        </div>

        {/* Features Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {truck.features.slice(0, 3).map((feature, index) => (
            <span key={index} className="bg-gray-800 text-xs px-2 py-1 rounded">
              {feature}
            </span>
          ))}
          {truck.features.length > 3 && (
            <span className="bg-gray-700 text-xs px-2 py-1 rounded">+{truck.features.length - 3} more</span>
          )}
        </div>

        {/* CTA Button */}
        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded transition-colors">
          View Details & Video
        </button>

        {/* Additional Info */}
        <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
          <span>Stock: {truck.stockNumber}</span>
          <span>{truck.inquiries} inquiries</span>
        </div>
      </div>
    </Link>
  )
}

export default TruckCard
