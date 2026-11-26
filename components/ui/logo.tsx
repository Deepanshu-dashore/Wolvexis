import Link from "next/link"

interface LogoProps {
  className?: string
  variant?: "dark" | "light"
  showTagline?: boolean
}

export function Logo({ className = "", variant = "dark", showTagline = false }: LogoProps) {
  const isLight = variant === "light" // on dark background
  const navyColor = isLight ? "#FFFFFF" : "#0B1F44"
  const goldColor = "#D4AF6A"
  const dividerColor = isLight ? "rgba(255, 255, 255, 0.25)" : "#D0D5DD"
  const subtextColor = isLight ? "rgba(255, 255, 255, 0.75)" : "#5A626A"

  return (
    <Link
      href="/"
      className={`inline-flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${className}`}
      aria-label="Wolvexis Technologies - Home"
    >
      <div className="inline-flex items-center gap-3.5">
        {/* Stylized 'W' Monogram matching brand guide */}
        <span className="relative flex items-center justify-center w-9 h-7 shrink-0 transition-transform duration-300 group-hover:scale-105">
          <svg
            viewBox="0 0 44 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            {/* Left downward angled thick stroke */}
            <path
              d="M0 2.5L10 29.5H16.5L6.5 2.5H0Z"
              fill={navyColor}
            />
            {/* Center upward connecting stroke */}
            <path
              d="M10 29.5L20 2.5H26.5L16.5 29.5H10Z"
              fill={navyColor}
            />
            {/* Second inner downward stroke */}
            <path
              d="M18.5 2.5L27 25H33.5L25 2.5H18.5Z"
              fill={navyColor}
            />
            {/* Accent Gold diagonal upward stroke */}
            <path
              d="M27 25L37.5 2.5H44L33.5 25H27Z"
              fill={goldColor}
            />
          </svg>
        </span>

        {/* Vertical Divider */}
        <span
          className="h-7 w-[1.5px] transition-colors"
          style={{ backgroundColor: dividerColor }}
          aria-hidden="true"
        />

        {/* Wordmark */}
        <div className="flex flex-col justify-center">
          <div className="flex items-start">
            <span
              className="text-lg font-bold tracking-tight leading-none"
              style={{
                color: navyColor,
                fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              Wolvexis
            </span>
            <span
              className="text-[9px] font-semibold ml-0.5 -mt-1 leading-none select-none"
              style={{ color: isLight ? goldColor : "#2563EB" }}
            >
              ®
            </span>
          </div>
          <span
            className="text-[9px] font-semibold tracking-[0.28em] uppercase leading-tight mt-1"
            style={{ color: subtextColor }}
          >
            TECHNOLOGIES
          </span>
        </div>
      </div>

      {showTagline && (
        <span
          className="text-[11px] font-medium tracking-tight mt-1.5"
          style={{ color: isLight ? "rgba(255, 255, 255, 0.7)" : "#5A626A" }}
        >
          Engineering Tomorrow. Together.
        </span>
      )}
    </Link>
  )
}
