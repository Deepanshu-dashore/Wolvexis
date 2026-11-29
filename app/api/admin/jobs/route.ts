import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { getJobs, createJob, updateJobStatus } from "@/lib/db/repo"

export async function GET() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const jobs = await getJobs(false) // return all (active and closed)
  return NextResponse.json({ success: true, jobs })
}

export async function POST(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await request.json()
    if (!data.title || !data.description || !data.focus) {
      return NextResponse.json({ error: "Title, focus, and description are required" }, { status: 400 })
    }

    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
    const newJob = await createJob({
      ...data,
      slug,
      status: data.status || "active",
      featured: Boolean(data.featured),
    })

    return NextResponse.json({ success: true, job: newJob })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id, status } = await request.json()
    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 })
    }

    const updated = await updateJobStatus(id, status)
    return NextResponse.json({ success: updated })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
