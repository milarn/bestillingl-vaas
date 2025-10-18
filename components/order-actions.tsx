"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, XCircle } from "lucide-react"

interface OrderActionsProps {
  order: {
    id: string
    status: string
    price: number | null
    admin_notes: string | null
  }
  adminUserId: string
}

export function OrderActions({ order, adminUserId }: OrderActionsProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [price, setPrice] = useState(order.price?.toString() || "")
  const [adminNotes, setAdminNotes] = useState(order.admin_notes || "")
  const [newStatus, setNewStatus] = useState(order.status)
  const [statusNotes, setStatusNotes] = useState("")

  const handleUpdatePrice = async () => {
    setIsLoading(true)
    setError(null)
    const supabase = createClient()

    try {
      const { error: updateError } = await supabase
        .from("orders")
        .update({
          price: Number.parseFloat(price),
          admin_notes: adminNotes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)

      if (updateError) throw updateError

      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "En feil oppstod")
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async () => {
    if (!price) {
      setError("Du må sette en pris før du godkjenner")
      return
    }

    setIsLoading(true)
    setError(null)
    const supabase = createClient()

    try {
      // Update order status
      const { error: updateError } = await supabase
        .from("orders")
        .update({
          status: "approved",
          price: Number.parseFloat(price),
          admin_notes: adminNotes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)

      if (updateError) throw updateError

      // Add to status history
      await supabase.from("order_status_history").insert({
        order_id: order.id,
        status: "approved",
        notes: statusNotes || "Bestilling godkjent",
        changed_by: adminUserId,
      })

      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "En feil oppstod")
    } finally {
      setIsLoading(false)
    }
  }

  const handleReject = async () => {
    setIsLoading(true)
    setError(null)
    const supabase = createClient()

    try {
      // Update order status
      const { error: updateError } = await supabase
        .from("orders")
        .update({
          status: "rejected",
          admin_notes: adminNotes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)

      if (updateError) throw updateError

      // Add to status history
      await supabase.from("order_status_history").insert({
        order_id: order.id,
        status: "rejected",
        notes: statusNotes || "Bestilling avvist",
        changed_by: adminUserId,
      })

      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "En feil oppstod")
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateStatus = async () => {
    setIsLoading(true)
    setError(null)
    const supabase = createClient()

    try {
      // Update order status
      const { error: updateError } = await supabase
        .from("orders")
        .update({
          status: newStatus,
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.id)

      if (updateError) throw updateError

      // Add to status history
      await supabase.from("order_status_history").insert({
        order_id: order.id,
        status: newStatus,
        notes: statusNotes,
        changed_by: adminUserId,
      })

      setStatusNotes("")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "En feil oppstod")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Pricing Card */}
      <Card>
        <CardHeader>
          <CardTitle>Prissetting</CardTitle>
          <CardDescription>Sett pris og notater for bestillingen</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="price">Pris (kr)</Label>
            <Input
              id="price"
              type="number"
              placeholder="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              disabled={order.status !== "pending"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="admin-notes">Admin notater</Label>
            <Textarea
              id="admin-notes"
              placeholder="Interne notater eller melding til kunde"
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              disabled={order.status !== "pending"}
            />
          </div>

          {order.status === "pending" && (
            <Button
              onClick={handleUpdatePrice}
              disabled={isLoading}
              className="w-full bg-transparent"
              variant="outline"
            >
              {isLoading ? "Lagrer..." : "Lagre pris og notater"}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Approval Actions */}
      {order.status === "pending" && (
        <Card>
          <CardHeader>
            <CardTitle>Godkjenning</CardTitle>
            <CardDescription>Godkjenn eller avvis bestillingen</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status-notes">Melding til kunde (valgfritt)</Label>
              <Textarea
                id="status-notes"
                placeholder="Melding som vises til kunden"
                rows={2}
                value={statusNotes}
                onChange={(e) => setStatusNotes(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleApprove} disabled={isLoading} className="flex-1">
                <CheckCircle className="mr-2 h-4 w-4" />
                Godkjenn
              </Button>
              <Button onClick={handleReject} disabled={isLoading} variant="destructive" className="flex-1">
                <XCircle className="mr-2 h-4 w-4" />
                Avvis
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Status Update */}
      {order.status !== "pending" && (
        <Card>
          <CardHeader>
            <CardTitle>Oppdater status</CardTitle>
            <CardDescription>Endre status på bestillingen</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="new-status">Ny status</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger id="new-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="approved">Godkjent</SelectItem>
                  <SelectItem value="in_progress">Pågår</SelectItem>
                  <SelectItem value="completed">Fullført</SelectItem>
                  <SelectItem value="rejected">Avvist</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="update-notes">Notater (valgfritt)</Label>
              <Textarea
                id="update-notes"
                placeholder="Notater om statusendringen"
                rows={2}
                value={statusNotes}
                onChange={(e) => setStatusNotes(e.target.value)}
              />
            </div>

            <Button onClick={handleUpdateStatus} disabled={isLoading || newStatus === order.status} className="w-full">
              {isLoading ? "Oppdaterer..." : "Oppdater status"}
            </Button>
          </CardContent>
        </Card>
      )}

      {error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}
    </>
  )
}
