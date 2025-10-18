import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, Package, User, Plus, Clock, CheckCircle2, XCircle, AlertCircle, ArrowUpRight } from "lucide-react"

export default async function CustomerDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, company_name")
    .eq("id", user.id)
    .single()

  const firstName = profile?.full_name?.split(' ')[0] || profile?.company_name || user.email?.split('@')[0]

  const { data: orders } = await supabase
    .from("orders")
    .select(`
      *,
      services (name, category)
    `)
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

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
              Velkommen tilbake, {firstName}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Her er oversikten over dine bestillinger</p>
          </div>
          <form action="/auth/signout" method="post">
            <Button variant="outline" type="submit" className="rounded-xl border-slate-200 dark:border-slate-700">
              Logg ut
            </Button>
          </form>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Link 
            href="/customer/new-order" 
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div className="p-3 bg-blue-500 text-white rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Plus className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">Ny bestilling</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Bestill tjenester</p>
              </div>
            </div>
          </Link>

          <Link 
            href="/customer/calendar" 
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div className="p-3 bg-teal-500 text-white rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">Kalender</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Kommende bookinger</p>
              </div>
            </div>
          </Link>

          <Link 
            href="/customer/orders" 
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">Mine bestillinger</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Se alle ordre</p>
              </div>
            </div>
          </Link>

          <Link 
            href="/customer/profile" 
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div className="p-3 bg-purple-500 text-white rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">Min profil</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">Rediger informasjon</p>
              </div>
            </div>
          </Link>
        </div>

        <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
          <CardHeader className="border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Siste bestillinger</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Oversikt over dine nyeste ordre</p>
              </div>
              <Button variant="outline" asChild className="rounded-xl">
                <Link href="/customer/orders" className="flex items-center gap-2">
                  Se alle
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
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
                          <p className="font-semibold text-slate-900 dark:text-slate-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {order.services?.name}
                          </p>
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
                      </div>
                      {order.price && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{order.price} kr</p>
                        </div>
                      )}
                    </Link>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
                  <Package className="h-8 w-8 text-slate-400" />
                </div>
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
