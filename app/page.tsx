import { ArrowRight, Calendar, CheckCircle, Upload, Users, Wrench } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SystemOverview() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-50 dark:to-slate-300 bg-clip-text text-transparent mb-4">Lovaas</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Komplett loesning for maskin- og tjenesteutleie med kunde- og adminportal
          </p>
        </div>

        {/* System Architecture Visualization */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Customer Portal */}
          <Card className="border-2 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-xl">Kundeportal</CardTitle>
              </div>
              <CardDescription>For kunder som bestiller tjenester</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Registrering & Innlogging</p>
                    <p className="text-xs text-muted-foreground">Sikker autentisering med e-post</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Kalender & Booking</p>
                    <p className="text-xs text-muted-foreground">Velg dato og tid for tjenester</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Wrench className="h-5 w-5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Bestill Maskiner & Tjenester</p>
                    <p className="text-xs text-muted-foreground">Broeyting, salting, maaking, maskiner</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Upload className="h-5 w-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Last opp Bilder/Videoer</p>
                    <p className="text-xs text-muted-foreground">Dokumenter behov og resultater</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Statusoppdateringer</p>
                    <p className="text-xs text-muted-foreground">Foelg bestillingen i sanntid</p>
                  </div>
                </div>
              </div>
              <Button className="w-full mt-4" asChild>
                <Link href="/auth/sign-up">
                  Kom i gang <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Database/System Core */}
          <Card className="border-2 border-slate-300 dark:border-slate-700">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-slate-200 dark:bg-slate-800 rounded-lg">
                  <svg
                    className="h-6 w-6 text-slate-700 dark:text-slate-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                  </svg>
                </div>
                <CardTitle className="text-xl">Database & System</CardTitle>
              </div>
              <CardDescription>Sentral datalagring og logikk</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <p className="font-medium text-sm mb-1">Brukere & Autentisering</p>
                  <p className="text-xs text-muted-foreground">Sikker haandtering av brukerdata</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <p className="font-medium text-sm mb-1">Bestillinger</p>
                  <p className="text-xs text-muted-foreground">Alle ordre med status og detaljer</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <p className="font-medium text-sm mb-1">Tjenester & Maskiner</p>
                  <p className="text-xs text-muted-foreground">Katalog over tilgjengelige tjenester</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <p className="font-medium text-sm mb-1">Filer & Media</p>
                  <p className="text-xs text-muted-foreground">Bilder og videoer fra kunder</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                  <p className="font-medium text-sm mb-1">Priser & Godkjenninger</p>
                  <p className="text-xs text-muted-foreground">Prissetting og admin-godkjenning</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Admin Portal */}
          <Card className="border-2 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg">
                  <svg
                    className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <CardTitle className="text-xl">Adminportal</CardTitle>
              </div>
              <CardDescription>For firmaet som haandterer bestillinger</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg
                    className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-sm">Oversikt over Bestillinger</p>
                    <p className="text-xs text-muted-foreground">Se alle innkommende ordre</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-sm">Prissetting</p>
                    <p className="text-xs text-muted-foreground">Sett pris paa hver bestilling</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Godkjenn/Avvis</p>
                    <p className="text-xs text-muted-foreground">Manuell godkjenning av ordre</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-sm">Oppdater Status</p>
                    <p className="text-xs text-muted-foreground">Hold kunder informert</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Upload className="h-5 w-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Se Opplastede Filer</p>
                    <p className="text-xs text-muted-foreground">Bilder og videoer fra kunder</p>
                  </div>
                </div>
              </div>
              <Button className="w-full mt-4 bg-transparent" variant="outline" asChild>
                <Link href="/admin">
                  Admin Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Workflow Diagram */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl">Arbeidsflyt</CardTitle>
            <CardDescription>Slik fungerer bestillingsprosessen</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-blue-600 dark:text-blue-400">1</span>
                </div>
                <h3 className="font-semibold mb-1">Kunde Registrerer</h3>
                <p className="text-xs text-muted-foreground">Oppretter konto og logger inn</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-purple-600 dark:text-purple-400">2</span>
                </div>
                <h3 className="font-semibold mb-1">Bestiller Tjeneste</h3>
                <p className="text-xs text-muted-foreground">Velger tjeneste, dato og laster opp bilder</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-yellow-600 dark:text-yellow-400">3</span>
                </div>
                <h3 className="font-semibold mb-1">Admin Vurderer</h3>
                <p className="text-xs text-muted-foreground">Ser bestilling og prissetter</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">4</span>
                </div>
                <h3 className="font-semibold mb-1">Godkjenning</h3>
                <p className="text-xs text-muted-foreground">Admin godkjenner eller avviser</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-teal-600 dark:text-teal-400">5</span>
                </div>
                <h3 className="font-semibold mb-1">Statusoppdatering</h3>
                <p className="text-xs text-muted-foreground">Kunde foelger fremdrift</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Stack */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Teknisk Stack</CardTitle>
            <CardDescription>Moderne og paalitelig teknologi</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-blue-600 dark:text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Autentisering
                </h3>
                <p className="text-sm text-muted-foreground">
                  Supabase Auth med e-post/passord og Row Level Security (RLS)
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                  </svg>
                  Database
                </h3>
                <p className="text-sm text-muted-foreground">Supabase PostgreSQL med automatisk API-generering</p>
              </div>
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Upload className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  Fillagring
                </h3>
                <p className="text-sm text-muted-foreground">Vercel Blob for bilder og videoer</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Footer */}
      <div className="mt-16 text-center pb-8">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          &copy; {new Date().getFullYear()} Lovaas. Alle rettigheter reservert.
        </p>
      </div>
    </div>
  )
}
