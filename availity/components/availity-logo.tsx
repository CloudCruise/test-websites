export function AvailityLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* Logo icon */}
      <div className="relative">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          {/* First interlocking shape */}
          <path
            d="M8 12C8 8.68629 10.6863 6 14 6H20C23.3137 6 26 8.68629 26 12V18C26 21.3137 23.3137 24 20 24H14C10.6863 24 8 21.3137 8 18V12Z"
            fill="url(#gradient1)"
          />
          {/* Second interlocking shape */}
          <path
            d="M14 16C14 12.6863 16.6863 10 20 10H26C29.3137 10 32 12.6863 32 16V22C32 25.3137 29.3137 28 26 28H20C16.6863 28 14 25.3137 14 22V16Z"
            fill="url(#gradient2)"
          />
          <defs>
            <linearGradient id="gradient1" x1="8" y1="6" x2="26" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF8C00" />
              <stop offset="1" stopColor="#FFA500" />
            </linearGradient>
            <linearGradient id="gradient2" x1="14" y1="10" x2="32" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFB347" />
              <stop offset="1" stopColor="#FFCC5C" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Logo text */}
      <span className="text-3xl font-normal text-white">Availity</span>
    </div>
  )
}
