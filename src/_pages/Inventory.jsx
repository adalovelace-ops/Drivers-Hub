"use client"

import { useState, useEffect } from "react"
import { Filter, Grid, List, Search, SlidersHorizontal } from "lucide-react"
import TruckCard from "../components/TruckCard"
import trucksAPI from "../api/trucksAPI"

const Inventory = () => {
  const [trucks, setTrucks] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [filterOptions, setFilterOptions] = useState({})
  const [showFilters, setShowFilters] = useState(false)

  const [filters, setFilters] = useState({
    make: "",
    model: "",
    year: "",
    location: "",
    priceMin: "",
    priceMax: "",
    mileageMax: "",
    fuelType: "",
    sortBy: "featured",
    search: "",
  })

  useEffect(() => {
    loadTrucks()
    loadFilterOptions()
  }, [currentPage, filters])

  const loadTrucks = async () => {
    setLoading(true)
    try {
      const response = await trucksAPI.getAllTrucks(currentPage, 20, filters)
      setTrucks(response.trucks)
      setTotalPages(response.totalPages)
      setTotalCount(response.totalCount)
    } catch (error) {
      console.error("Error loading trucks:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadFilterOptions = async () => {
    try {
      const options = await trucksAPI.getFilterOptions()
      setFilterOptions(options)
    } catch (error) {
      console.error("Error loading filter options:", error)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setCurrentPage(1) // Reset to first page when filters change
  }

  const handleSearch = async (searchTerm) => {
    if (searchTerm.trim()) {
      setLoading(true)
      try {
        const results = await trucksAPI.searchTrucks(searchTerm, 100)
        setTrucks(results)
        setTotalCount(results.length)
        setTotalPages(Math.ceil(results.length / 20))
      } catch (error) {
        console.error("Error searching trucks:", error)
      } finally {
        setLoading(false)
      }
    } else {
      loadTrucks()
    }
  }

  const clearFilters = () => {
    setFilters({
      make: "",
      model: "",
      year: "",
      location: "",
      priceMin: "",
      priceMax: "",
      mileageMax: "",
      fuelType: "",
      sortBy: "featured",
      search: "",
    })
  }

  const handleViewUpdate = async (truckId) => {
    await trucksAPI.updateTruckViews(truckId)
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="bg-black py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">OUR INVENTORY</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Browse our AI-curated collection of over 3,000 lifted trucks and SUVs. Each vehicle comes with AI-generated
            showcase videos and detailed specifications.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="Search by make, model, year, or features..."
              className="w-full bg-gray-800 text-white p-4 pr-12 rounded-lg border border-gray-700 focus:border-orange-500 focus:outline-none"
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch(filters.search)}
            />
            <button
              onClick={() => handleSearch(filters.search)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-500"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Filter Toggle & View Controls */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters{" "}
              {Object.values(filters).filter((v) => v).length > 0 &&
                `(${Object.values(filters).filter((v) => v).length})`}
            </button>

            {Object.values(filters).filter((v) => v).length > 0 && (
              <button onClick={clearFilters} className="text-orange-500 hover:text-orange-400 text-sm">
                Clear All
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-gray-400">
              Showing {trucks.length} of {totalCount.toLocaleString()} vehicles
            </span>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">View:</span>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? "bg-orange-500" : "bg-gray-700"}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${viewMode === "list" ? "bg-orange-500" : "bg-gray-700"}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="bg-black rounded-lg p-6 mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Advanced Filters
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <select
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.make}
                onChange={(e) => handleFilterChange("make", e.target.value)}
              >
                <option value="">Any Make</option>
                {filterOptions.makes?.map((make) => (
                  <option key={make} value={make}>
                    {make}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Model (e.g., F-150, Silverado)"
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.model}
                onChange={(e) => handleFilterChange("model", e.target.value)}
              />

              <select
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.year}
                onChange={(e) => handleFilterChange("year", e.target.value)}
              >
                <option value="">Any Year</option>
                {filterOptions.years?.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>

              <select
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.location}
                onChange={(e) => handleFilterChange("location", e.target.value)}
              >
                <option value="">Any Location</option>
                {filterOptions.locations?.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Min Price"
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.priceMin}
                onChange={(e) => handleFilterChange("priceMin", e.target.value)}
              />

              <input
                type="number"
                placeholder="Max Price"
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.priceMax}
                onChange={(e) => handleFilterChange("priceMax", e.target.value)}
              />

              <input
                type="number"
                placeholder="Max Mileage"
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.mileageMax}
                onChange={(e) => handleFilterChange("mileageMax", e.target.value)}
              />

              <select
                className="bg-gray-800 text-white p-3 rounded border border-gray-700"
                value={filters.fuelType}
                onChange={(e) => handleFilterChange("fuelType", e.target.value)}
              >
                <option value="">Any Fuel Type</option>
                {filterOptions.fuelTypes?.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4">
              <label className="text-gray-400">Sort by:</label>
              <select
                className="bg-gray-800 text-white p-2 rounded border border-gray-700"
                value={filters.sortBy}
                onChange={(e) => handleFilterChange("sortBy", e.target.value)}
              >
                <option value="featured">Featured First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="year_desc">Year: Newest First</option>
                <option value="year_asc">Year: Oldest First</option>
                <option value="mileage_asc">Mileage: Low to High</option>
                <option value="mileage_desc">Mileage: High to Low</option>
                <option value="popularity">Most Popular</option>
              </select>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading trucks...</p>
          </div>
        )}

        {/* Vehicle Grid */}
        {!loading && (
          <>
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-6"}>
              {trucks.map((truck) => (
                <TruckCard key={truck.id} truck={truck} onViewUpdate={handleViewUpdate} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="bg-gray-800 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  Previous
                </button>

                <div className="flex gap-2">
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const page = i + 1
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 rounded ${
                          currentPage === page ? "bg-orange-500 text-white" : "bg-gray-800 text-white"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="bg-gray-800 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* No Results */}
        {!loading && trucks.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-2xl font-bold mb-4">No trucks found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={clearFilters}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Inventory
