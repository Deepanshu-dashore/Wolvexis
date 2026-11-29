import { cookies } from "next/headers"
import { createHmac } from "crypto"

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@wolvexis.internal"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123456"
const ADMIN_SECRET = process.env.ADMIN_SECRET || "wolvexis_super_secure_jwt_token_key_2026"
const COOKIE_NAME = "wvx_admin_session"

function signToken(email: string): string {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + 86400000 * 7 })).toString("base64url")
  const signature = createHmac("sha256", ADMIN_SECRET).update(payload).digest("base64url")
  return `${payload}.${signature}`
}

function verifyToken(token: string): { valid: boolean; email?: string } {
  try {
    const [payloadB64, signature] = token.split(".")
    if (!payloadB64 || !signature) return { valid: false }

    const expectedSig = createHmac("sha256", ADMIN_SECRET).update(payloadB64).digest("base64url")
    if (signature !== expectedSig) return { valid: false }

    const data = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"))
    if (data.exp && Date.now() > data.exp) return { valid: false }

    return { valid: true, email: data.email }
  } catch {
    return { valid: false }
  }
}

export async function verifyAdminCredentials(email: string, pass: string): Promise<boolean> {
  const targetEmail = ADMIN_EMAIL.trim().toLowerCase()
  const targetPass = ADMIN_PASSWORD.trim()
  return email.trim().toLowerCase() === targetEmail && pass === targetPass
}

export async function setAdminSessionCookie(email: string) {
  const token = signToken(email)
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
  return token
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}

export async function getAdminSession(): Promise<{ authenticated: boolean; email?: string }> {
  const cookieStore = await cookies()
  const cookie = cookieStore.get(COOKIE_NAME)
  if (!cookie?.value) return { authenticated: false }

  const verified = verifyToken(cookie.value)
  return { authenticated: verified.valid, email: verified.email }
}
