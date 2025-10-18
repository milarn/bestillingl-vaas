import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertCircle } from "lucide-react"

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
              <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <CardTitle className="text-2xl">Autentiseringsfeil</CardTitle>
            <CardDescription>Det oppstod en feil under autentiseringen. Vennligst prøv igjen.</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-2">
            <Button asChild className="w-full">
              <Link href="/auth/login">Tilbake til innlogging</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/">Tilbake til forsiden</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
