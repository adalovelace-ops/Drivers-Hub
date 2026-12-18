import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"

export default function NewsSection() {
  const articles = [
    {
      id: 1,
      title: "2024 Ford F-150 Raptor R: The Ultimate Off-Road Beast",
      excerpt: "Discover what makes the new Raptor R the most powerful production truck Ford has ever built.",
      image: "/placeholder.svg?height=300&width=400&text=Ford+Raptor+R+News",
      date: "January 15, 2024",
      slug: "2024-ford-f150-raptor-r-review",
    },
    {
      id: 2,
      title: "Custom Lift Kit Installation: What You Need to Know",
      excerpt: "Everything you need to know about choosing and installing the perfect lift kit for your truck.",
      image: "/placeholder.svg?height=300&width=400&text=Lift+Kit+Installation",
      date: "January 10, 2024",
      slug: "custom-lift-kit-installation-guide",
    },
    {
      id: 3,
      title: "Top 5 Truck Accessories for 2024",
      excerpt: "The must-have accessories that will take your lifted truck to the next level this year.",
      image: "/placeholder.svg?height=300&width=400&text=Truck+Accessories+2024",
      date: "January 5, 2024",
      slug: "top-truck-accessories-2024",
    },
  ]

  return (
    <section className="py-20 px-6 bg-white text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">LATEST NEWS &amp; INSIGHTS</h2>
            <p className="text-xl text-gray-600">Stay up to date with the latest truck trends and industry news</p>
          </div>
          <Link
            href="/how-different"
            className="hidden md:flex items-center gap-2 text-emerald-800 hover:text-emerald-700 font-medium"
          >
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.id}
              href="/how-different"
              className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden hover:scale-105 transition-all duration-300 block"
            >
              <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </div>
                <h3 className="text-xl font-bold mb-3 line-clamp-2">{article.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">{article.excerpt}</p>
                <span className="text-emerald-800 font-medium text-sm hover:underline">Read More →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link href="/how-different" className="text-emerald-800 hover:text-emerald-700 font-medium inline-flex items-center gap-2">
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
