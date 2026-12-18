import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-white py-16 px-6 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img
              src="/placeholder.svg?height=60&width=120&text=Lifted+Trucks"
              alt="Lifted Trucks"
              className="h-12 w-auto mb-6"
            />
            <p className="text-emerald-200/80 mb-6">
              America&apos;s #1 custom truck dealer since 1995. We specialize in lifted trucks, custom builds, and premium
              accessories with nationwide shipping.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-emerald-200/80 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-emerald-200/80 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-emerald-200/80 hover:text-white cursor-pointer transition-colors" />
              <Youtube className="h-6 w-6 text-emerald-200/80 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/inventory" className="text-emerald-200/80 hover:text-white transition-colors">
                  Inventory
                </Link>
              </li>
              <li>
                <Link href="/financing" className="text-emerald-200/80 hover:text-white transition-colors">
                  Financing
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-emerald-200/80 hover:text-white transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/service" className="text-emerald-200/80 hover:text-white transition-colors">
                  Service
                </Link>
              </li>
              <li>
                <Link href="/lift-shop" className="text-emerald-200/80 hover:text-white transition-colors">
                  The Lift Shop
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">SERVICES</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/service" className="text-emerald-200/80 hover:text-white transition-colors">
                  Custom Builds
                </Link>
              </li>
              <li>
                <Link href="/lift-shop" className="text-emerald-200/80 hover:text-white transition-colors">
                  Lift Kits
                </Link>
              </li>
              <li>
                <Link href="/lift-shop" className="text-emerald-200/80 hover:text-white transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/service" className="text-emerald-200/80 hover:text-white transition-colors">
                  Maintenance
                </Link>
              </li>
              <li>
                <Link href="/service" className="text-emerald-200/80 hover:text-white transition-colors">
                  Warranties
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">CONTACT</h3>
            <div className="space-y-4 text-emerald-200/80">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-emerald-300 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">LIFTED TRUCKS</p>
                  <p>844-702-2401</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-emerald-300 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">THE LIFT SHOP</p>
                  <p>844-622-5123</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-emerald-300 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">EMAIL</p>
                  <p>info@liftedtrucks.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-300 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">HEADQUARTERS</p>
                  <p>Phoenix, Arizona</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-emerald-200/80 text-sm mb-4 md:mb-0">© 2024 Lifted Trucks. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/how-different" className="text-emerald-200/80 hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/locations" className="text-emerald-200/80 hover:text-white transition-colors">
              Locations
            </Link>
            <Link href="/financing" className="text-emerald-200/80 hover:text-white transition-colors">
              Financing
            </Link>
            <Link href="/service" className="text-emerald-200/80 hover:text-white transition-colors">
              Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
