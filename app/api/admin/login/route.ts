import { NextResponse } from "next/server"
import { verifyAdminCredentials, setAdminSessionCookie } from "@/lib/auth/admin-auth"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
    }

    const isValid = await verifyAdminCredentials(email, password)
    if (!isValid) {
      return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 })
    }

    await setAdminSessionCookie(email)

    return NextResponse.json({
      success: true,
      message: "Admin authentication successful.",
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Login failed" }, { status: 500 })
  }
}
