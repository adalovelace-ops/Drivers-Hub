type BrandLogoProps = {
  tone?: "light" | "dark"
  className?: string
}

/** Official Drivers Hub transparent logo (white ink for dark green bars, deep green ink for light grounds). */
export default function BrandLogo({ tone = "light", className = "" }: BrandLogoProps) {
  const src = tone === "light" ? "/images/drivers-hub-logo-light.png" : "/images/drivers-hub-logo-dark.png"

  return (
    <img
      src={src}
      alt="Drivers Hub"
      className={`h-11 w-auto select-none object-contain ${className}`}
    />
  )
}
