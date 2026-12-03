export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.wolvexistechnologies.cloud"
).replace(/\/+$/, "")

export const SITE_NAME = "Wolvexis Technologies"
export const SITE_SLOGAN = "Engineering Tomorrow. Together."
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`
export const COMPANY_LOGO_IMAGE = `${SITE_URL}/company-logo.png`
