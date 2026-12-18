// Truck data generator with realistic specifications
class TrucksGenerator {
  constructor() {
    this.makes = ["Ford", "Chevrolet", "Ram", "Toyota", "GMC", "Nissan", "Jeep", "Honda", "Mazda", "Isuzu"]

    this.models = {
      Ford: ["F-150", "F-250 Super Duty", "F-350 Super Duty", "Ranger", "Bronco", "F-150 Raptor", "F-450 Super Duty"],
      Chevrolet: ["Silverado 1500", "Silverado 2500HD", "Silverado 3500HD", "Colorado", "Tahoe", "Suburban"],
      Ram: ["1500", "2500", "3500", "Power Wagon", "TRX", "ProMaster City"],
      Toyota: ["Tundra", "Tacoma", "Sequoia", "4Runner", "Highlander", "Tundra TRD Pro"],
      GMC: ["Sierra 1500", "Sierra 2500HD", "Sierra 3500HD", "Canyon", "Yukon", "Yukon XL"],
      Nissan: ["Titan", "Titan XD", "Frontier", "Armada", "Pathfinder"],
      Jeep: ["Gladiator", "Wrangler", "Grand Cherokee", "Cherokee", "Compass"],
      Honda: ["Ridgeline", "Pilot", "Passport", "CR-V"],
      Mazda: ["CX-9", "CX-5", "CX-30"],
      Isuzu: ["D-Max", "MU-X"],
    }

    this.engines = [
      "3.5L V6 EcoBoost",
      "5.0L V8",
      "6.2L V8 Supercharged",
      "3.0L V6 Turbo Diesel",
      "6.6L V8 Duramax Turbo-Diesel",
      "6.7L V8 Power Stroke Turbo Diesel",
      "5.7L V8 HEMI",
      "6.4L V8 HEMI",
      "3.5L Twin-Turbo V6",
      "2.7L V6 EcoBoost",
      "6.0L V8",
      "7.3L V8",
    ]

    this.transmissions = [
      "10-Speed Automatic",
      "8-Speed Automatic",
      "6-Speed Manual",
      "CVT",
      "Allison 10-Speed Automatic",
      "TorqShift 10-Speed Automatic",
    ]

    this.colors = [
      "Oxford White",
      "Agate Black",
      "Magnetic Metallic",
      "Ruby Red Metallic",
      "Summit White",
      "Onyx Black",
      "Silver Ice Metallic",
      "Cajun Red Tintcoat",
      "Flame Red Clear Coat",
      "Granite Crystal Metallic",
      "Patriot Blue Pearl",
      "Solar Octane",
      "Army Green",
      "Carbonized Gray Metallic",
    ]

    this.locations = [
      "Phoenix, AZ",
      "Dallas, TX",
      "Houston, TX",
      "Miami, FL",
      "Los Angeles, CA",
      "San Diego, CA",
      "Denver, CO",
      "Atlanta, GA",
      "Tampa, FL",
      "Austin, TX",
      "Charlotte, NC",
      "Nashville, TN",
      "Las Vegas, NV",
      "Oklahoma City, OK",
      "Kansas City, MO",
      "San Antonio, TX",
      "Jacksonville, FL",
      "Memphis, TN",
    ]

    this.features = [
      "Custom Lift Kit",
      "LED Light Bar",
      "All-Terrain Tires",
      "Leather Seats",
      "Navigation System",
      "Backup Camera",
      "Heated Seats",
      "Remote Start",
      "Tonneau Cover",
      "Running Boards",
      "Bed Liner",
      "Tow Package",
      "Off-Road Package",
      "Premium Audio",
      "Sunroof",
      "Wireless Charging",
      "Apple CarPlay",
      "Android Auto",
      "Adaptive Cruise Control",
      "360-Degree Camera",
      "Blind Spot Monitoring",
      "Lane Keep Assist",
      "Automatic Emergency Braking",
      "Trailer Brake Controller",
      "Skid Plates",
      "Rock Rails",
      "Winch Ready Bumper",
    ]

    this.liftKits = [
      "2-inch Leveling Kit",
      "4-inch Suspension Lift",
      "6-inch Lift Kit",
      "8-inch Extreme Lift",
      "3-inch Body Lift",
      "5-inch Coilover Lift",
      "7-inch Long Travel Kit",
      "4-inch Spacer Lift",
    ]

    this.tireTypes = [
      "All-Terrain",
      "Mud-Terrain",
      "Highway",
      "Off-Road",
      "Rock Crawling",
      "Sand/Desert",
      "Winter/Snow",
      "Performance",
    ]
  }

  generateRandomTruck(id) {
    const make = this.getRandomItem(this.makes)
    const model = this.getRandomItem(this.models[make])
    const year = this.getRandomYear()
    const mileage = this.getRandomMileage(year)
    const price = this.calculatePrice(make, model, year, mileage)

    return {
      id,
      make,
      model,
      year,
      price: `$${price.toLocaleString()}`,
      mileage: mileage.toLocaleString(),
      location: this.getRandomItem(this.locations),
      featured: Math.random() < 0.1, // 10% chance of being featured
      fuelType: this.getFuelType(make, model),
      engine: this.getRandomItem(this.engines),
      transmission: this.getRandomItem(this.transmissions),
      drivetrain: this.getDrivetrain(),
      exteriorColor: this.getRandomItem(this.colors),
      interiorColor: this.getInteriorColor(),
      description: this.generateDescription(make, model, year),
      images: this.generateImages(make, model, year, id),
      videoUrl: this.generateVideoUrl(make, model, year, id),
      features: this.generateFeatures(),
      liftKit: this.getRandomItem(this.liftKits),
      tireSize: this.getTireSize(),
      tireType: this.getRandomItem(this.tireTypes),
      condition: this.getCondition(year, mileage),
      mpg: this.getMPG(make, model),
      seatingCapacity: this.getSeatingCapacity(model),
      bedLength: this.getBedLength(model),
      towingCapacity: this.getTowingCapacity(make, model),
      payloadCapacity: this.getPayloadCapacity(make, model),
      warranty: this.getWarranty(year),
      certifiedPreOwned: Math.random() < 0.3,
      dealerNotes: this.generateDealerNotes(),
      lastServiceDate: this.getLastServiceDate(),
      accidentHistory: Math.random() < 0.15 ? "Minor" : "Clean",
      ownerHistory: Math.random() < 0.7 ? "1 Owner" : "2 Owners",
      keyFeatures: this.getKeyFeatures(make, model),
      customizations: this.getCustomizations(),
      inspectionScore: Math.floor(Math.random() * 20) + 80, // 80-100
      marketValue: this.getMarketValue(price),
      financing: this.getFinancingOptions(price),
      tradeInValue: Math.floor(price * 0.7),
      tags: this.generateTags(make, model),
      popularity: Math.floor(Math.random() * 100),
      viewCount: Math.floor(Math.random() * 10000),
      inquiries: Math.floor(Math.random() * 50),
      dateAdded: this.getRandomDate(),
      lastUpdated: new Date().toISOString(),
      dealerId: Math.floor(Math.random() * 10) + 1,
      stockNumber: this.generateStockNumber(),
      vin: this.generateVIN(),
      carfaxUrl: `https://carfax.com/vehicle/${this.generateVIN()}`,
      autoCheckUrl: `https://autocheck.com/vehicle/${this.generateVIN()}`,
    }
  }

  generateImages(make, model, year, id) {
    const baseUrl = "https://api.generated-photos.com/api/v1/faces"
    const truckImagePrompts = [
      `${year} ${make} ${model} lifted truck front view`,
      `${year} ${make} ${model} lifted truck side profile`,
      `${year} ${make} ${model} truck interior dashboard`,
      `${year} ${make} ${model} truck rear view with lift kit`,
      `${year} ${make} ${model} truck engine bay`,
      `${year} ${make} ${model} truck bed with accessories`,
    ]

    return truckImagePrompts.map(
      (prompt, index) => `/placeholder.svg?height=400&width=600&text=${encodeURIComponent(prompt)}&id=${id}_${index}`,
    )
  }

  generateVideoUrl(make, model, year, id) {
    // This would integrate with AI video generation services
    const videoPrompt = `${year} ${make} ${model} lifted truck 360 degree showcase video`
    return `https://api.runwayml.com/v1/generate-video?prompt=${encodeURIComponent(videoPrompt)}&id=${id}`
  }

  generateDescription(make, model, year) {
    const descriptions = [
      `This stunning ${year} ${make} ${model} combines rugged capability with premium comfort. Featuring a custom lift kit and premium upgrades throughout.`,
      `Experience the perfect blend of power and luxury in this ${year} ${make} ${model}. Meticulously maintained and ready for any adventure.`,
      `Dominate any terrain with this ${year} ${make} ${model}. Custom lifted with premium accessories and professional installation.`,
      `Turn heads wherever you go with this ${year} ${make} ${model}. Loaded with features and built to perform both on and off-road.`,
      `This ${year} ${make} ${model} represents the pinnacle of truck engineering. Custom modifications and premium materials throughout.`,
    ]
    return this.getRandomItem(descriptions)
  }

  generateFeatures() {
    const numFeatures = Math.floor(Math.random() * 10) + 8 // 8-18 features
    const shuffled = [...this.features].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, numFeatures)
  }

  getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)]
  }

  getRandomYear() {
    const currentYear = new Date().getFullYear()
    return Math.floor(Math.random() * 10) + (currentYear - 9) // Last 10 years
  }

  getRandomMileage(year) {
    const currentYear = new Date().getFullYear()
    const age = currentYear - year
    const avgMilesPerYear = 12000 + Math.random() * 8000 // 12k-20k per year
    return Math.floor(age * avgMilesPerYear + Math.random() * 10000)
  }

  calculatePrice(make, model, year, mileage) {
    let basePrice = 45000 // Base price

    // Adjust for make/model
    const premiumMakes = ["Ford", "Ram", "Chevrolet"]
    if (premiumMakes.includes(make)) basePrice += 10000

    // Adjust for year
    const currentYear = new Date().getFullYear()
    const yearMultiplier = 1 + (year - 2015) * 0.05
    basePrice *= yearMultiplier

    // Adjust for mileage
    const mileageReduction = Math.floor(mileage / 10000) * 2000
    basePrice -= mileageReduction

    // Add custom lift premium
    basePrice += Math.random() * 15000 + 5000

    return Math.max(25000, Math.floor(basePrice))
  }

  getFuelType(make, model) {
    const dieselModels = ["F-250", "F-350", "2500", "3500", "Silverado 2500HD", "Sierra 2500HD"]
    return dieselModels.some((m) => model.includes(m)) ? "Diesel" : "Gasoline"
  }

  getDrivetrain() {
    return Math.random() < 0.9 ? "4WD" : "AWD"
  }

  getInteriorColor() {
    const interiorColors = ["Black", "Gray", "Tan", "Brown", "Red", "Beige"]
    return this.getRandomItem(interiorColors)
  }

  getCondition(year, mileage) {
    const currentYear = new Date().getFullYear()
    const age = currentYear - year

    if (age <= 2 && mileage < 30000) return "Excellent"
    if (age <= 4 && mileage < 60000) return "Very Good"
    if (age <= 6 && mileage < 100000) return "Good"
    return "Fair"
  }

  getTireSize() {
    const sizes = ["33x12.50R20", "35x12.50R20", "37x12.50R20", "285/70R17", "305/70R18", "33x10.50R15"]
    return this.getRandomItem(sizes)
  }

  getMPG(make, model) {
    const baseMPG =
      model.includes("2500") || model.includes("3500") ? { city: 12, highway: 16 } : { city: 16, highway: 22 }

    return {
      city: baseMPG.city + Math.floor(Math.random() * 4) - 2,
      highway: baseMPG.highway + Math.floor(Math.random() * 4) - 2,
    }
  }

  getSeatingCapacity(model) {
    const crewCabModels = ["F-150", "Silverado", "Sierra", "Tundra", "Titan"]
    return crewCabModels.some((m) => model.includes(m)) ? (Math.random() < 0.7 ? 5 : 6) : Math.random() < 0.5 ? 2 : 3
  }

  getBedLength(model) {
    const bedLengths = ["5.5 ft", "6.5 ft", "8 ft"]
    return this.getRandomItem(bedLengths)
  }

  getTowingCapacity(make, model) {
    if (model.includes("2500") || model.includes("3500")) {
      return Math.floor(Math.random() * 5000) + 15000 // 15k-20k lbs
    }
    return Math.floor(Math.random() * 5000) + 8000 // 8k-13k lbs
  }

  getPayloadCapacity(make, model) {
    if (model.includes("2500") || model.includes("3500")) {
      return Math.floor(Math.random() * 1000) + 3000 // 3k-4k lbs
    }
    return Math.floor(Math.random() * 800) + 1500 // 1.5k-2.3k lbs
  }

  getWarranty(year) {
    const currentYear = new Date().getFullYear()
    const age = currentYear - year

    if (age <= 3) return "Factory Warranty Remaining"
    if (age <= 5) return "Extended Warranty Available"
    return "As-Is"
  }

  generateDealerNotes() {
    const notes = [
      "Meticulously maintained with complete service records",
      "Custom lift professionally installed with warranty",
      "Non-smoker vehicle, garage kept",
      "Recent major service completed",
      "All recalls completed, ready to drive",
      "Premium upgrade package included",
      "Trade-in welcome, financing available",
    ]
    return this.getRandomItem(notes)
  }

  getLastServiceDate() {
    const daysAgo = Math.floor(Math.random() * 180) // Within last 6 months
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    return date.toISOString().split("T")[0]
  }

  getKeyFeatures(make, model) {
    const features = {
      Ford: ["Built Ford Tough", "EcoBoost Engine", "SYNC Technology"],
      Chevrolet: ["Duramax Diesel", "MyLink Infotainment", "Z71 Off-Road"],
      Ram: ["HEMI Power", "Uconnect System", "Air Suspension"],
      Toyota: ["TRD Pro Package", "Toyota Safety Sense", "Crawl Control"],
      GMC: ["Professional Grade", "MultiPro Tailgate", "AT4 Off-Road"],
    }
    return features[make] || ["Premium Features", "Advanced Technology", "Off-Road Capable"]
  }

  getCustomizations() {
    const customizations = [
      "Custom Paint Job",
      "LED Lighting Package",
      "Performance Exhaust",
      "Cold Air Intake",
      "Upgraded Suspension",
      "Custom Wheels",
      "Brush Guard",
      "Bed Cover",
      "Side Steps",
      "Roof Rack",
    ]
    const numCustomizations = Math.floor(Math.random() * 5) + 2
    return [...customizations].sort(() => 0.5 - Math.random()).slice(0, numCustomizations)
  }

  getMarketValue(price) {
    const numPrice = Number.parseInt(price.replace(/[$,]/g, ""))
    return {
      excellent: Math.floor(numPrice * 1.1),
      good: numPrice,
      fair: Math.floor(numPrice * 0.9),
    }
  }

  getFinancingOptions(price) {
    const numPrice = Number.parseInt(price.replace(/[$,]/g, ""))
    return {
      monthlyPayment: Math.floor(numPrice / 60), // 60 month estimate
      downPayment: Math.floor(numPrice * 0.2),
      interestRate: (Math.random() * 5 + 3).toFixed(1), // 3-8%
      termOptions: [36, 48, 60, 72, 84],
    }
  }

  generateTags(make, model) {
    const baseTags = ["lifted", "custom", "4wd", "truck"]
    const makeTags = [make.toLowerCase()]
    const modelTags = model.toLowerCase().split(" ")
    return [...baseTags, ...makeTags, ...modelTags]
  }

  getRandomDate() {
    const start = new Date(2023, 0, 1)
    const end = new Date()
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString()
  }

  generateStockNumber() {
    return "LT" + Math.random().toString(36).substr(2, 6).toUpperCase()
  }

  generateVIN() {
    const chars = "ABCDEFGHJKLMNPRSTUVWXYZ1234567890"
    let vin = ""
    for (let i = 0; i < 17; i++) {
      vin += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return vin
  }

  generateBulkTrucks(count = 3000) {
    console.log(`Generating ${count} trucks...`)
    const trucks = []

    for (let i = 1; i <= count; i++) {
      trucks.push(this.generateRandomTruck(i))

      if (i % 100 === 0) {
        console.log(`Generated ${i}/${count} trucks...`)
      }
    }

    console.log(`Successfully generated ${count} trucks!`)
    return trucks
  }
}

export default TrucksGenerator
