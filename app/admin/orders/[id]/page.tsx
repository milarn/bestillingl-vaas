import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, Calendar, MapPin, User } from "lucide-react"
import { OrderActions } from "@/components/order-actions"

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { id } = await params

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: adminCheck } = await supabase.from("admin_users").select("user_id").eq("user_id", user.id).single()

  if (!adminCheck) {
    redirect("/customer")
  }

  // Get order details
  const { data: order } = await supabase
    .from("orders")
    .select(
      `
      *,
      services (name, category, description, base_price),
      profiles (full_name, company_name, phone, address)
    `,
    )
    .eq("id", id)
    .single()

  if (!order) {
    notFound()
  }

  // Get order files
  const { data: files } = await supabase.from("order_files").select("*").eq("order_id", id).order("created_at")

  // Get status history
  const { data: statusHistory } = await supabase
    .from("order_status_history")
    .select(
      `
      *,
      profiles (full_name)
    `,
    )
    .eq("order_id", id)
    .order("created_at", { ascending: false })

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    in_progress: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    completed: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  }

  const statusLabels: Record<string, string> = {
    pending: "Venter på godkjenning",
    approved: "Godkjent",
    rejected: "Avvist",
    in_progress: "Pågår",
    completed: "Fullført",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Tilbake til dashboard
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Order Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{order.services?.name}</CardTitle>
                    <CardDescription>{order.services?.description}</CardDescription>
                  </div>
                  <Badge className={statusColors[order.status]}>{statusLabels[order.status]}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Dato og tid</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.scheduled_date).toLocaleDateString("nb-NO", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                          {order.scheduled_time && ` kl. ${order.scheduled_time.slice(0, 5)}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Lokasjon</p>
                        <p className="text-sm text-muted-foreground">{order.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Kunde</p>
                        <p className="text-sm text-muted-foreground">
                          {order.profiles?.full_name || order.profiles?.company_name || "Ukjent"}
                        </p>
                        {order.profiles?.phone && (
                          <p className="text-sm text-muted-foreground">{order.profiles.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-1">Basispris</p>
                      <p className="text-sm text-muted-foreground">
                        {order.services?.base_price ? `${order.services.base_price} kr` : "Ikke satt"}
                      </p>
                    </div>
                  </div>
                </div>

                {order.description && (
                  <div>
                    <p className="text-sm font-medium mb-2">Beskrivelse fra kunde</p>
                    <p className="text-sm text-muted-foreground p-3 bg-muted/50 rounded-lg">{order.description}</p>
                  </div>
                )}

                {files && files.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Opplastede filer ({files.length})</p>
                    <div className="grid grid-cols-2 gap-3">
                      {files.map((file) => (
                        <a
                          key={file.id}
                          href={file.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 border rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <p className="text-sm font-medium truncate">{file.file_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {file.file_type} • {(file.file_size / 1024).toFixed(0)} KB
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Status History */}
            {statusHistory && statusHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Statushistorikk</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {statusHistory.map((history) => (
                      <div key={history.id} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className={statusColors[history.status]}>{statusLabels[history.status]}</Badge>
                            <p className="text-xs text-muted-foreground">
                              {new Date(history.created_at).toLocaleDateString("nb-NO")} kl.{" "}
                              {new Date(history.created_at).toLocaleTimeString("nb-NO", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                          {history.notes && <p className="text-sm text-muted-foreground">{history.notes}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Actions Sidebar */}
          <div className="space-y-6">
            <OrderActions order={order} adminUserId={user.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
