import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"

export default function HeroSection() {
  return (
    <div className="relative min-h-screen flex bg-emerald-950 text-white">
      {/* Left side - Main hero content */}
      <div className="flex-1 relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(2,44,34,0.85), rgba(6,78,59,0.78)), url('/placeholder.svg?height=800&width=1200')`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-center h-screen px-12 max-w-2xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight text-white">
            SHOP OVER 1000 TRUCKS AND SUVs
            <br />
            WE SHIP NATIONWIDE
          </h1>

          <p className="text-xl mb-2 text-emerald-100">AMERICA'S NUMBER 1 CUSTOM TRUCK DEALER, SINCE 1995.</p>

          <p className="text-lg mb-12 font-medium text-emerald-300">Work Hard. Play Hard. Drive Harder.</p>

          {/* Filter controls */}
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg">
            <div className="grid grid-cols-4 gap-4 mb-4">
              <Select>
                <SelectTrigger className="bg-white text-black">
                  <SelectValue placeholder="Any Make" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ford">Ford</SelectItem>
                  <SelectItem value="chevrolet">Chevrolet</SelectItem>
                  <SelectItem value="dodge">Dodge</SelectItem>
                  <SelectItem value="toyota">Toyota</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="bg-white text-black">
                  <SelectValue placeholder="Any State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="texas">Texas</SelectItem>
                  <SelectItem value="california">California</SelectItem>
                  <SelectItem value="florida">Florida</SelectItem>
                  <SelectItem value="arizona">Arizona</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="bg-white text-black">
                  <SelectValue placeholder="Any Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="phoenix">Phoenix</SelectItem>
                  <SelectItem value="dallas">Dallas</SelectItem>
                  <SelectItem value="miami">Miami</SelectItem>
                  <SelectItem value="los-angeles">Los Angeles</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="bg-white text-black">
                  <SelectValue placeholder="All Filters" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price">Price Range</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
                  <SelectItem value="mileage">Mileage</SelectItem>
                  <SelectItem value="features">Features</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3">Show 1,153 Matches</Button>
          </div>
        </div>
      </div>

      {/* Right side - Kevin Costner section */}
      <div className="w-96 relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(2,44,34,0.75), rgba(2,44,34,0.88)), url('/placeholder.svg?height=800&width=400')`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-center h-screen p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2 text-white">
              KEVIN COSTNER'S
              <br />
              JOURNEY
            </h2>
            <p className="text-lg text-emerald-100">WITH LIFTED TRUCKS</p>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="w-16 h-16 rounded-full border-2 border-white bg-transparent hover:bg-white/20 self-start"
          >
            <Plus className="h-8 w-8 text-white" />
          </Button>
        </div>
      </div>
    </div>
  )
}
