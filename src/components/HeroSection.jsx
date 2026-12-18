import { Plus } from "lucide-react"

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Main hero content */}
      <div className="flex-1 relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/placeholder.svg?height=800&width=1200&text=Lifted+Ford+Raptor+Hero')`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-center min-h-screen px-6 lg:px-12 max-w-4xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            SHOP OVER 1000 TRUCKS AND SUVs
            <br />
            WE SHIP NATIONWIDE
          </h1>

          <p className="text-lg lg:text-xl mb-2 text-gray-200">AMERICA'S NUMBER 1 CUSTOM TRUCK DEALER, SINCE 1995.</p>

          <p className="text-base lg:text-lg mb-8 lg:mb-12 font-medium text-orange-400">
            Work Hard. Play Hard. Drive Harder.
          </p>

          {/* Filter controls */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 lg:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <select className="bg-white text-black p-3 rounded border-0 font-medium">
                <option>Any Make</option>
                <option>Ford</option>
                <option>Chevrolet</option>
                <option>Ram</option>
                <option>Toyota</option>
                <option>GMC</option>
              </select>

              <select className="bg-white text-black p-3 rounded border-0 font-medium">
                <option>Any State</option>
                <option>Texas</option>
                <option>California</option>
                <option>Florida</option>
                <option>Arizona</option>
                <option>Colorado</option>
              </select>

              <select className="bg-white text-black p-3 rounded border-0 font-medium">
                <option>Any Location</option>
                <option>Phoenix</option>
                <option>Dallas</option>
                <option>Miami</option>
                <option>Los Angeles</option>
                <option>Denver</option>
              </select>

              <select className="bg-white text-black p-3 rounded border-0 font-medium">
                <option>All Filters</option>
                <option>Price Range</option>
                <option>Year</option>
                <option>Mileage</option>
                <option>Features</option>
              </select>
            </div>

            <button className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 rounded transition-colors">
              Show 1,153 Matches
            </button>
          </div>
        </div>
      </div>

      {/* Right side - Kevin Costner section */}
      <div className="w-full lg:w-96 relative min-h-[50vh] lg:min-h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('/placeholder.svg?height=800&width=400&text=Kevin+Costner+Portrait')`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-center min-h-[50vh] lg:min-h-screen p-6 lg:p-8">
          <div className="mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-2">
              KEVIN COSTNER'S
              <br />
              JOURNEY
            </h2>
            <p className="text-base lg:text-lg text-gray-200">WITH LIFTED TRUCKS</p>
          </div>

          <button className="w-16 h-16 rounded-full border-2 border-white bg-transparent hover:bg-white/20 transition-colors flex items-center justify-center self-start">
            <Plus className="h-8 w-8 text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
