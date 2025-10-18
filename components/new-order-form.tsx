"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarPicker } from "@/components/calendar-picker"
import { Upload } from "lucide-react"

interface Service {
  id: string
  name: string
  description: string | null
  category: string
  base_price: number | null
}

interface NewOrderFormProps {
  services: Service[]
  userId: string
}

export function NewOrderForm({ services, userId }: NewOrderFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    serviceId: "",
    scheduledDate: "",
    scheduledTime: "",
    location: "",
    description: "",
  })
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const { data: orderData, error: insertError } = await supabase
        .from("orders")
        .insert({
          customer_id: userId,
          service_id: formData.serviceId,
          scheduled_date: formData.scheduledDate,
          scheduled_time: formData.scheduledTime || null,
          location: formData.location,
          description: formData.description || null,
          status: "pending",
        })
        .select()
        .single()

      if (insertError) throw insertError

      if (selectedFiles.length > 0 && orderData) {
        for (const file of selectedFiles) {
          const formData = new FormData()
          formData.append("file", file)
          formData.append("orderId", orderData.id)

          const response = await fetch("/api/upload", {
            method: "POST",
            body: formData,
          })

          if (!response.ok) {
            console.error("File upload failed for:", file.name)
          }
        }
      }

      router.push("/customer/orders?success=true")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "En feil oppstod")
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const fileArray = Array.from(files)
    // Check file sizes
    const oversizedFiles = fileArray.filter((f) => f.size > 10 * 1024 * 1024)
    if (oversizedFiles.length > 0) {
      setError(`Noen filer er for store. Maks 10MB per fil.`)
      return
    }

    setSelectedFiles((prev) => [...prev, ...fileArray])
    setError(null)
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const selectedService = services.find((s) => s.id === formData.serviceId)

  // Group services by category
  const machineServices = services.filter((s) => s.category === "machine")
  const regularServices = services.filter((s) => s.category === "service")

  const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="service">Velg tjeneste *</Label>
        <Select value={formData.serviceId} onValueChange={(value) => setFormData({ ...formData, serviceId: value })}>
          <SelectTrigger id="service">
            <SelectValue placeholder="Velg en tjeneste" />
          </SelectTrigger>
          <SelectContent>
            {regularServices.length > 0 && (
              <>
                <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">Tjenester</div>
                {regularServices.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    {service.name}
                    {service.base_price && ` - fra ${service.base_price} kr`}
                  </SelectItem>
                ))}
              </>
            )}
            {machineServices.length > 0 && (
              <>
                <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">Maskiner</div>
                {machineServices.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    {service.name}
                    {service.base_price && ` - fra ${service.base_price} kr`}
                  </SelectItem>
                ))}
              </>
            )}
          </SelectContent>
        </Select>
        {selectedService?.description && <p className="text-sm text-muted-foreground">{selectedService.description}</p>}
      </div>

      <div className="space-y-2">
        <Label>Velg dato *</Label>
        <CalendarPicker
          selectedDate={formData.scheduledDate}
          onDateSelect={(date) => setFormData({ ...formData, scheduledDate: date })}
          minDate={new Date().toISOString().split("T")[0]}
        />
        {formData.scheduledDate && (
          <p className="text-sm text-muted-foreground">
            Valgt dato:{" "}
            {new Date(formData.scheduledDate).toLocaleDateString("nb-NO", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="time">Velg tidspunkt (valgfritt)</Label>
        <Select
          value={formData.scheduledTime}
          onValueChange={(value) => setFormData({ ...formData, scheduledTime: value })}
        >
          <SelectTrigger id="time">
            <SelectValue placeholder="Velg et tidspunkt" />
          </SelectTrigger>
          <SelectContent>
            {timeSlots.map((time) => (
              <SelectItem key={time} value={time}>
                {time}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Adresse/Lokasjon *</Label>
        <Input
          id="location"
          type="text"
          placeholder="Gateadresse, postnummer og sted"
          required
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Beskrivelse (valgfritt)</Label>
        <Textarea
          id="description"
          placeholder="Beskriv oppdraget i detalj, spesielle ønsker eller annen relevant informasjon"
          rows={4}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="files">Bilder/Videoer (valgfritt)</Label>
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" type="button" className="bg-transparent">
            <label className="cursor-pointer">
              <Upload className="mr-2 h-4 w-4" />
              Velg filer
              <input
                id="files"
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </Button>
          <p className="text-sm text-muted-foreground">Maks 10MB per fil</p>
        </div>

        {selectedFiles.length > 0 && (
          <div className="space-y-2 mt-3">
            <p className="text-sm font-medium">Valgte filer ({selectedFiles.length})</p>
            <div className="space-y-2">
              {selectedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {file.type.split("/")[0]} • {(file.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeFile(index)} className="ml-2">
                    Fjern
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? "Sender bestilling..." : "Send bestilling"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()} className="bg-transparent">
          Avbryt
        </Button>
      </div>

      <p className="text-sm text-muted-foreground">
        * Bestillingen vil bli vurdert og priset av admin før den godkjennes. Du vil motta en statusoppdatering.
      </p>
    </form>
  )
}
