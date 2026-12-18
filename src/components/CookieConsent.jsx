"use client"

import { useState } from "react"

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      <div className="bg-white text-black rounded-lg shadow-2xl p-6">
        <p className="text-sm mb-4 leading-relaxed">
          This website uses cookies, including cookies from third-parties, for operational reasons, statistical
          analysis, personalization, to offer you targeted content that fits your interests, and to measure advertising
          campaigns. You can accept these cookies, or you can modify your choices.
        </p>

        <div className="flex flex-col gap-2">
          <button className="text-sm text-blue-600 hover:underline p-0 text-left">Customize cookie consent →</button>

          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setIsVisible(false)}
              className="flex-1 border border-gray-300 text-black hover:bg-gray-50 py-2 px-4 rounded text-sm font-medium transition-colors"
            >
              Necessary only
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="flex-1 bg-black hover:bg-gray-800 text-white py-2 px-4 rounded text-sm font-medium transition-colors"
            >
              Enable all
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
