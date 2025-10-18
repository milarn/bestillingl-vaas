import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react"

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ success?: string }> }) {
  const supabase = await createClient()
  const params = await searchParams

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: orders } = await supabase
    .from("orders")
    .select(`
      *,
      services (name, category, description)
    `)
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false })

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
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/customer" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Tilbake til dashboard
            </Link>
          </Button>
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-50 dark:to-slate-300 bg-clip-text text-transparent">
            Mine bestillinger
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Oversikt over alle dine bestillinger</p>
        </div>

        {params.success && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
            <p className="text-green-800 dark:text-green-200 font-medium">
              ✓ Bestilling opprettet! Du vil motta en bekreftelse når den er behandlet.
            </p>
          </div>
        )}

        <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
          <CardHeader className="border-b border-slate-200 dark:border-slate-800">
            <CardTitle>Alle bestillinger</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {orders && orders.length > 0 ? (
              <div className="space-y-3">
                {orders.map((order) => {
                  const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || Clock
                  return (
                    <Link
                      key={order.id}
                      href={`/customer/orders/${order.id}`}
                      className="flex items-center justify-between p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all hover:shadow-lg group"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-slate-900 dark:text-slate-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {order.services?.name}
                          </h3>
                          <span className={statusConfig[order.status as keyof typeof statusConfig]?.className}>
                            <StatusIcon className="h-4 w-4" />
                            {statusConfig[order.status as keyof typeof statusConfig]?.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(order.scheduled_date).toLocaleDateString("nb-NO")}
                            {order.scheduled_time && ` kl. ${order.scheduled_time.slice(0, 5)}`}
                          </span>
                          <span>•</span>
                          <span>{order.location}</span>
                        </div>
                        {order.services?.description && (
                          <p className="text-sm text-slate-600 dark:text-slate-400">{order.services.description}</p>
                        )}
                      </div>
                      {order.price && (
                        <div className="text-right ml-4">
                          <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{order.price} kr</p>
                        </div>
                      )}
                    </Link>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-600 dark:text-slate-400 mb-4">Du har ingen bestillinger ennå</p>
                <Button asChild className="rounded-xl">
                  <Link href="/customer/new-order">Opprett din første bestilling</Link>
                </Button>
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
