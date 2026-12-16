/* eslint-disable @next/next/no-img-element */
// Portal screenshots are served as lossless PNGs at several widths.
// The site's default image compression blurs their small text and thin chart lines.

const BASE = "/amethyst-assets/portal/"

const SCREENS = {
  dashboard: { width: 2560, height: 1600, smaller: [1280] },
  "analytics-dashboard": { width: 2560, height: 1600, smaller: [1280] },
  "schedule-management": { width: 2560, height: 1600, smaller: [1280] },
  "engagement-explorer": { width: 2560, height: 1600, smaller: [1280] },
  "analytics-insights": { width: 2320, height: 816, smaller: [580, 1160] },
} as const

export type PortalScreen = keyof typeof SCREENS

export default function PortalImage({
  screen,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  screen: PortalScreen
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  const { width, height, smaller } = SCREENS[screen]
  const srcSet = [
    ...smaller.map((w) => `${BASE}${screen}-${w}.png ${w}w`),
    `${BASE}${screen}.png ${width}w`,
  ].join(", ")
  return (
    <img
      src={`${BASE}${screen}.png`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  )
}
