import Link from "next/link"
import Image from "next/image"

interface LogoProps {
  className?: string
  variant?: "dark" | "light" | "white"
  showTagline?: boolean
  symbolOnly?: boolean
  height?: number
}

export function Logo({
  className = "",
  variant = "dark",
  symbolOnly = false,
  height = 42,
}: LogoProps) {
  const isLight = variant === "light"

  if (symbolOnly) {
    return (
      <Link
        href="/"
        className={`inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${className}`}
        aria-label="Wolvexis Technologies - Home"
      >
        <Image
          src="/Comapny logo/10_symbol_transparent.png"
          alt="Wolvexis Technologies Symbol"
          width={height}
          height={height}
          priority
          className="h-10 w-10 sm:h-12 sm:w-12 object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
    )
  }

  // Exact uploaded nav main logo (1024x317, aspect ratio ~3.23):
  // Uses high-res navy + gold logo for navbar / light backgrounds
  const logoSrc = isLight
    ? "/Comapny logo/logo_horizontal_navy.png"
    : variant === "white"
      ? "/Comapny logo/logo_horizontal_white.png"
      : "/Comapny logo/logo_horizontal_navy.png"

  const aspectRatio = variant === "white" ? 3.67 : 3.23
  const calculatedWidth = Math.round(height * aspectRatio)

  return (
    <Link
      href="/"
      className={`inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${className}`}
      aria-label="Wolvexis Technologies - Home"
    >
      <div className="relative flex items-center transition-opacity duration-200 group-hover:opacity-90">
        <Image
          src={logoSrc}
          alt="Wolvexis Technologies"
          width={calculatedWidth}
          height={height}
          priority
          className="h-8 sm:h-9 md:h-10 lg:h-[42px] w-auto object-contain"
          style={{ maxHeight: `${Math.max(height, 44)}px` }}
        />
      </div>
    </Link>
  )
}
