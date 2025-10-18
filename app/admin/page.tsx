import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle, Clock, Package, XCircle, AlertCircle, CheckCircle2 } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: adminCheck } = await supabase.from("admin_users").select("user_id").eq("user_id", user.id).single()

  if (!adminCheck) {
    redirect("/customer")
  }

  const { data: orders, error: ordersError } = await supabase
    .from("orders")
    .select(`
      *,
      services (name, category),
      profiles (full_name, company_name, phone)
    `)
    .order("created_at", { ascending: false })

  console.log('Admin Dashboard - Orders:', orders?.length || 0)

  const pendingCount = orders?.filter((o) => o.status === "pending").length || 0
  const approvedCount = orders?.filter((o) => o.status === "approved").length || 0
  const inProgressCount = orders?.filter((o) => o.status === "in_progress").length || 0
  const completedCount = orders?.filter((o) => o.status === "completed").length || 0

  const statusConfig = {
    pending: {
      label: "Venter",
      icon: Clock,
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-yellow-50 text-yellow-700 border border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800"
    },
    approved: {
      label: "Godkjent",
      icon: CheckCircle2,
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800"
    },
    rejected: {
      label: "Avvist",
      icon: XCircle,
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800"
    },
    in_progress: {
      label: "Pågår",
      icon: AlertCircle,
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800"
    },
    completed: {
      label: "Fullført",
      icon: CheckCircle2,
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50/50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-10">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-50 dark:to-slate-300 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Håndter og godkjenn bestillinger</p>
          </div>
          <form action="/auth/signout" method="post">
            <Button variant="outline" type="submit" className="rounded-xl border-slate-200 dark:border-slate-700">
              Logg ut
            </Button>
          </form>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg shadow-yellow-500/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Venter på godkjenning</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingCount}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg shadow-green-500/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Godkjente</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedCount}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg shadow-blue-500/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pågående</CardTitle>
              <Package className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressCount}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg shadow-slate-500/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fullførte</CardTitle>
              <XCircle className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedCount}</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
          <CardHeader className="border-b border-slate-200 dark:border-slate-800">
            <CardTitle>Alle bestillinger</CardTitle>
            <CardDescription>Klikk på en bestilling for å se detaljer og godkjenne</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {orders && orders.length > 0 ? (
              <div className="space-y-3">
                {orders.map((order) => {
                  const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || Clock
                  return (
                    <Link
                      key={order.id}
                      href={`/admin/orders/${order.id}`}
                      className="flex items-center justify-between p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all hover:shadow-lg group"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <p className="font-semibold text-slate-900 dark:text-slate-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {order.services?.name}
                          </p>
                          <span className={statusConfig[order.status as keyof typeof statusConfig]?.className}>
                            <StatusIcon className="h-4 w-4" />
                            {statusConfig[order.status as keyof typeof statusConfig]?.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                          <span>
                            {new Date(order.scheduled_date).toLocaleDateString("nb-NO")}
                            {order.scheduled_time && ` kl. ${order.scheduled_time.slice(0, 5)}`}
                          </span>
                          <span>•</span>
                          <span>{order.location}</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          Kunde: {order.profiles?.full_name || order.profiles?.company_name || "Ukjent"}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        {order.price ? (
                          <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{order.price} kr</p>
                        ) : (
                          <p className="text-sm text-slate-500 dark:text-slate-400">Ikke priset</p>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Ingen bestillinger ennå</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} Løvaas. Alle rettigheter reservert.
          </p>
        </div>
      </div>
    </div>
  )
}
