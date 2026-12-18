"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      <Card className="bg-white text-black">
        <CardContent className="p-6">
          <p className="text-sm mb-4 leading-relaxed">
            This website uses cookies, including cookies from third-parties, for operational reasons, statistical
            analysis, personalization, to offer you targeted content that fits your interests, and to measure
            advertising campaigns. You can accept these cookies, or you can modify your choices.
          </p>

          <div className="flex flex-col gap-2">
            <Button variant="link" className="text-sm text-emerald-800 hover:underline p-0 h-auto justify-start">
              Customize cookie consent →
            </Button>

            <div className="flex gap-2 mt-2">
              <Button variant="outline" size="sm" onClick={() => setIsVisible(false)} className="flex-1">
                Necessary only
              </Button>
              <Button size="sm" onClick={() => setIsVisible(false)} className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white">
                Enable all
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
