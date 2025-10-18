import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { NewOrderForm } from "@/components/new-order-form"

export default async function NewOrderPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get all active services
  const { data: services } = await supabase.from("services").select("*").eq("is_active", true).order("category")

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

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Ny bestilling</CardTitle>
            <CardDescription>Fyll ut skjemaet for å bestille maskiner eller tjenester</CardDescription>
          </CardHeader>
          <CardContent>
            <NewOrderForm services={services || []} userId={user.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
