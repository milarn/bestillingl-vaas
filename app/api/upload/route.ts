import { put } from "@vercel/blob"
import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const orderId = formData.get("orderId") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (!orderId) {
      return NextResponse.json({ error: "No order ID provided" }, { status: 400 })
    }

    // Verify user owns this order or is admin
    const { data: order } = await supabase.from("orders").select("customer_id").eq("id", orderId).single()

    const { data: isAdmin } = await supabase.from("admin_users").select("user_id").eq("user_id", user.id).single()

    if (!order || (order.customer_id !== user.id && !isAdmin)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Upload to Vercel Blob
    const blob = await put(`orders/${orderId}/${file.name}`, file, {
      access: "public",
    })

    // Save file info to database
    const { error: dbError } = await supabase.from("order_files").insert({
      order_id: orderId,
      file_url: blob.url,
      file_name: file.name,
      file_type: file.type,
      file_size: file.size,
      uploaded_by: user.id,
    })

    if (dbError) throw dbError

    return NextResponse.json({
      url: blob.url,
      filename: file.name,
      size: file.size,
      type: file.type,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
