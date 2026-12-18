import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import CookieConsent from "./components/CookieConsent"
import Home from "./pages/Home"
import Inventory from "./pages/Inventory"
import VehicleDetail from "./pages/VehicleDetail"
import Financing from "./pages/Financing"
import Locations from "./pages/Locations"
import Service from "./pages/Service"
import LiftShop from "./pages/LiftShop"
import HowDifferent from "./pages/HowDifferent"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Blog from "./pages/Blog"
import BlogPost from "./pages/BlogPost"
import "./styles/index.css"

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/vehicle/:id" element={<VehicleDetail />} />
          <Route path="/financing" element={<Financing />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/service" element={<Service />} />
          <Route path="/lift-shop" element={<LiftShop />} />
          <Route path="/how-different" element={<HowDifferent />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
        <Footer />
        <CookieConsent />
      </div>
    </Router>
  )
}

export default App
