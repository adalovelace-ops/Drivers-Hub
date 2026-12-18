import TrucksGenerator from "./trucksGenerator.js"

class TrucksAPI {
  constructor() {
    this.generator = new TrucksGenerator()
    this.trucks = []
    this.isInitialized = false
  }

  async initialize() {
    if (this.isInitialized) return

    console.log("Initializing Trucks API...")

    // Check if we have cached data
    const cachedTrucks = localStorage.getItem("liftedTrucksData")
    const cacheTimestamp = localStorage.getItem("liftedTrucksTimestamp")

    const oneDay = 24 * 60 * 60 * 1000 // 24 hours in milliseconds
    const now = Date.now()

    if (cachedTrucks && cacheTimestamp && now - Number.parseInt(cacheTimestamp) < oneDay) {
      console.log("Loading trucks from cache...")
      this.trucks = JSON.parse(cachedTrucks)
    } else {
      console.log("Generating fresh truck data...")
      this.trucks = this.generator.generateBulkTrucks(3000)

      // Cache the data
      localStorage.setItem("liftedTrucksData", JSON.stringify(this.trucks))
      localStorage.setItem("liftedTrucksTimestamp", now.toString())
    }

    this.isInitialized = true
    console.log(`Trucks API initialized with ${this.trucks.length} vehicles`)
  }

  async getAllTrucks(page = 1, limit = 20, filters = {}) {
    await this.initialize()

    let filteredTrucks = [...this.trucks]

    // Apply filters
    if (filters.make) {
      filteredTrucks = filteredTrucks.filter((truck) => truck.make.toLowerCase().includes(filters.make.toLowerCase()))
    }

    if (filters.model) {
      filteredTrucks = filteredTrucks.filter((truck) => truck.model.toLowerCase().includes(filters.model.toLowerCase()))
    }

    if (filters.year) {
      filteredTrucks = filteredTrucks.filter((truck) => truck.year.toString() === filters.year.toString())
    }

    if (filters.location) {
      filteredTrucks = filteredTrucks.filter((truck) =>
        truck.location.toLowerCase().includes(filters.location.toLowerCase()),
      )
    }

    if (filters.priceMin) {
      filteredTrucks = filteredTrucks.filter((truck) => {
        const price = Number.parseInt(truck.price.replace(/[$,]/g, ""))
        return price >= Number.parseInt(filters.priceMin)
      })
    }

    if (filters.priceMax) {
      filteredTrucks = filteredTrucks.filter((truck) => {
        const price = Number.parseInt(truck.price.replace(/[$,]/g, ""))
        return price <= Number.parseInt(filters.priceMax)
      })
    }

    if (filters.mileageMax) {
      filteredTrucks = filteredTrucks.filter((truck) => {
        const mileage = Number.parseInt(truck.mileage.replace(/,/g, ""))
        return mileage <= Number.parseInt(filters.mileageMax)
      })
    }

    if (filters.fuelType) {
      filteredTrucks = filteredTrucks.filter((truck) => truck.fuelType.toLowerCase() === filters.fuelType.toLowerCase())
    }

    if (filters.featured) {
      filteredTrucks = filteredTrucks.filter((truck) => truck.featured)
    }

    // Apply sorting
    if (filters.sortBy) {
      filteredTrucks.sort((a, b) => {
        switch (filters.sortBy) {
          case "price_asc":
            return Number.parseInt(a.price.replace(/[$,]/g, "")) - Number.parseInt(b.price.replace(/[$,]/g, ""))
          case "price_desc":
            return Number.parseInt(b.price.replace(/[$,]/g, "")) - Number.parseInt(a.price.replace(/[$,]/g, ""))
          case "year_desc":
            return b.year - a.year
          case "year_asc":
            return a.year - b.year
          case "mileage_asc":
            return Number.parseInt(a.mileage.replace(/,/g, "")) - Number.parseInt(b.mileage.replace(/,/g, ""))
          case "mileage_desc":
            return Number.parseInt(b.mileage.replace(/,/g, "")) - Number.parseInt(a.mileage.replace(/,/g, ""))
          case "popularity":
            return b.popularity - a.popularity
          default:
            return 0
        }
      })
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedTrucks = filteredTrucks.slice(startIndex, endIndex)

    return {
      trucks: paginatedTrucks,
      totalCount: filteredTrucks.length,
      currentPage: page,
      totalPages: Math.ceil(filteredTrucks.length / limit),
      hasNextPage: endIndex < filteredTrucks.length,
      hasPrevPage: page > 1,
    }
  }

  async getTruckById(id) {
    await this.initialize()
    return this.trucks.find((truck) => truck.id === Number.parseInt(id))
  }

  async getFeaturedTrucks(limit = 6) {
    await this.initialize()
    return this.trucks
      .filter((truck) => truck.featured)
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, limit)
  }

  async getPopularTrucks(limit = 10) {
    await this.initialize()
    return this.trucks.sort((a, b) => b.viewCount - a.viewCount).slice(0, limit)
  }

  async getRecentTrucks(limit = 10) {
    await this.initialize()
    return this.trucks.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)).slice(0, limit)
  }

  async searchTrucks(query, limit = 20) {
    await this.initialize()

    const searchTerms = query.toLowerCase().split(" ")

    return this.trucks
      .filter((truck) => {
        const searchableText =
          `${truck.make} ${truck.model} ${truck.year} ${truck.description} ${truck.features.join(" ")}`.toLowerCase()
        return searchTerms.every((term) => searchableText.includes(term))
      })
      .slice(0, limit)
  }

  async getFilterOptions() {
    await this.initialize()

    const makes = [...new Set(this.trucks.map((truck) => truck.make))].sort()
    const years = [...new Set(this.trucks.map((truck) => truck.year))].sort((a, b) => b - a)
    const locations = [...new Set(this.trucks.map((truck) => truck.location))].sort()
    const fuelTypes = [...new Set(this.trucks.map((truck) => truck.fuelType))].sort()

    const prices = this.trucks.map((truck) => Number.parseInt(truck.price.replace(/[$,]/g, "")))
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)

    const mileages = this.trucks.map((truck) => Number.parseInt(truck.mileage.replace(/,/g, "")))
    const minMileage = Math.min(...mileages)
    const maxMileage = Math.max(...mileages)

    return {
      makes,
      years,
      locations,
      fuelTypes,
      priceRange: { min: minPrice, max: maxPrice },
      mileageRange: { min: minMileage, max: maxMileage },
    }
  }

  async getStatistics() {
    await this.initialize()

    const totalTrucks = this.trucks.length
    const featuredTrucks = this.trucks.filter((truck) => truck.featured).length
    const avgPrice =
      this.trucks.reduce((sum, truck) => sum + Number.parseInt(truck.price.replace(/[$,]/g, "")), 0) / totalTrucks

    const makeDistribution = this.trucks.reduce((acc, truck) => {
      acc[truck.make] = (acc[truck.make] || 0) + 1
      return acc
    }, {})

    const locationDistribution = this.trucks.reduce((acc, truck) => {
      acc[truck.location] = (acc[truck.location] || 0) + 1
      return acc
    }, {})

    return {
      totalTrucks,
      featuredTrucks,
      avgPrice: Math.floor(avgPrice),
      makeDistribution,
      locationDistribution,
      totalViews: this.trucks.reduce((sum, truck) => sum + truck.viewCount, 0),
      totalInquiries: this.trucks.reduce((sum, truck) => sum + truck.inquiries, 0),
    }
  }

  async generateAIVideo(truckId) {
    const truck = await this.getTruckById(truckId)
    if (!truck) return null

    // Simulate AI video generation
    const videoPrompt = `Professional showcase video of ${truck.year} ${truck.make} ${truck.model} lifted truck, 360-degree rotation, interior and exterior shots, off-road capabilities demonstration`

    // This would integrate with actual AI video generation services like:
    // - RunwayML
    // - Stable Video Diffusion
    // - Pika Labs
    // - Gen-2 by Runway

    const mockVideoResponse = {
      videoId: `video_${truckId}_${Date.now()}`,
      status: "generating",
      prompt: videoPrompt,
      estimatedTime: 120, // seconds
      webhookUrl: `/api/video-webhook/${truckId}`,
      previewUrl: null,
      finalUrl: null,
    }

    // Simulate video generation process
    setTimeout(() => {
      mockVideoResponse.status = "completed"
      mockVideoResponse.finalUrl = `https://cdn.liftedtrucks.com/videos/${mockVideoResponse.videoId}.mp4`
      mockVideoResponse.previewUrl = `https://cdn.liftedtrucks.com/videos/${mockVideoResponse.videoId}_preview.jpg`
    }, 5000)

    return mockVideoResponse
  }

  async updateTruckViews(truckId) {
    await this.initialize()
    const truck = this.trucks.find((t) => t.id === Number.parseInt(truckId))
    if (truck) {
      truck.viewCount += 1
      truck.lastUpdated = new Date().toISOString()

      // Update cache
      localStorage.setItem("liftedTrucksData", JSON.stringify(this.trucks))
    }
  }

  async addInquiry(truckId) {
    await this.initialize()
    const truck = this.trucks.find((t) => t.id === Number.parseInt(truckId))
    if (truck) {
      truck.inquiries += 1
      truck.lastUpdated = new Date().toISOString()

      // Update cache
      localStorage.setItem("liftedTrucksData", JSON.stringify(this.trucks))
    }
  }
}

// Create singleton instance
const trucksAPI = new TrucksAPI()
export default trucksAPI
