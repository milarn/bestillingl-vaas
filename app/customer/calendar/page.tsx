import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, CalendarIcon } from "lucide-react"

export default async function CalendarPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get all user's orders for the next 3 months
  const today = new Date()
  const threeMonthsLater = new Date(today)
  threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3)

  const { data: orders } = await supabase
    .from("orders")
    .select(
      `
      *,
      services (name, category)
    `,
    )
    .eq("customer_id", user.id)
    .gte("scheduled_date", today.toISOString().split("T")[0])
    .lte("scheduled_date", threeMonthsLater.toISOString().split("T")[0])
    .order("scheduled_date", { ascending: true })

  // Group orders by month
  const ordersByMonth: Record<string, typeof orders> = {}
  orders?.forEach((order) => {
    const date = new Date(order.scheduled_date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
    if (!ordersByMonth[monthKey]) {
      ordersByMonth[monthKey] = []
    }
    ordersByMonth[monthKey].push(order)
  })

  const monthNames = [
    "Januar",
    "Februar",
    "Mars",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Desember",
  ]

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    in_progress: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    completed: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  }

  const statusLabels: Record<string, string> = {
    pending: "Venter",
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
            <Link href="/customer">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Tilbake til dashboard
            </Link>
          </Button>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 flex items-center gap-3">
              <CalendarIcon className="h-8 w-8" />
              Kalender
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Oversikt over dine kommende bookinger</p>
          </div>
          <Button asChild>
            <Link href="/customer/new-order">Ny booking</Link>
          </Button>
        </div>

        {orders && orders.length > 0 ? (
          <div className="space-y-8">
            {Object.entries(ordersByMonth).map(([monthKey, monthOrders]) => {
              const [year, month] = monthKey.split("-")
              const monthIndex = Number.parseInt(month) - 1
              return (
                <Card key={monthKey}>
                  <CardHeader>
                    <CardTitle className="text-xl">
                      {monthNames[monthIndex]} {year}
                    </CardTitle>
                    <CardDescription>{monthOrders.length} booking(er)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {monthOrders.map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="text-center min-w-[60px]">
                              <div className="text-2xl font-bold">{new Date(order.scheduled_date).getDate()}</div>
                              <div className="text-xs text-muted-foreground uppercase">
                                {new Date(order.scheduled_date).toLocaleDateString("nb-NO", { weekday: "short" })}
                              </div>
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{order.services?.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {order.scheduled_time && `Kl. ${order.scheduled_time.slice(0, 5)} • `}
                                {order.location}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {order.price && <p className="font-semibold">{order.price} kr</p>}
                            <Badge className={statusColors[order.status]}>{statusLabels[order.status]}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Du har ingen kommende bookinger</p>
              <Button asChild>
                <Link href="/customer/new-order">Opprett din første booking</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
