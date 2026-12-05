import type { Metadata } from "next"

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.wolvexistechnologies.cloud"
).replace(/\/+$/, "")

export const SITE_NAME = "Wolvexis Technologies"
export const SITE_SLOGAN = "Engineering Tomorrow. Together."
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`
export const DEFAULT_OG_IMAGE_WIDTH = 1200
export const DEFAULT_OG_IMAGE_HEIGHT = 630
export const DEFAULT_OG_IMAGE_TYPE = "image/png"
export const DEFAULT_OG_IMAGE_ALT = "Wolvexis Technologies — Engineering Tomorrow. Together."
export const COMPANY_LOGO_IMAGE = `${SITE_URL}/company-logo.png`
export const TWITTER_HANDLE = "@WolvexisTech"

export interface SocialMetadataOptions {
  title: string
  description: string
  path?: string
  type?: "website" | "article"
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
  imageType?: string
  imageAlt?: string
  authors?: string[]
  twitterTitle?: string
  twitterDescription?: string
}

/**
 * Generates consistent Open Graph and Twitter/X social card metadata
 * compatible with WhatsApp, Instagram, LinkedIn, Facebook, Discord, and X.
 */
export function buildSocialMetadata({
  title,
  description,
  path = "",
  type = "website",
  imageUrl = DEFAULT_OG_IMAGE,
  imageWidth = DEFAULT_OG_IMAGE_WIDTH,
  imageHeight = DEFAULT_OG_IMAGE_HEIGHT,
  imageType = DEFAULT_OG_IMAGE_TYPE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  authors,
  twitterTitle,
  twitterDescription,
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  const normalizedPath = path === "/" ? "" : path
  const canonicalUrl = `${SITE_URL}${normalizedPath}`

  return {
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(authors && type === "article" ? { authors } : {}),
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: imageWidth,
          height: imageHeight,
          type: imageType,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle || title,
      description: twitterDescription || description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  }
}
