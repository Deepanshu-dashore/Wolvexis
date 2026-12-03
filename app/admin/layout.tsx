import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { AdminNav } from "./admin-nav"

export const metadata = {
  title: "Admin Console | Wolvexis Technologies",
  description: "Executive operations, inquiries management, and candidate onboarding dashboard.",
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getAdminSession()

  // Note: if user is not authenticated, AdminNav or child login page handles the view.
  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#0F172A] flex flex-col font-sans">
      <AdminNav authenticated={session.authenticated} email={session.email} />
      <main className="flex-1">{children}</main>
    </div>
  )
}
