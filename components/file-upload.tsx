"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, FileIcon, ImageIcon, VideoIcon } from "lucide-react"
import { useRouter } from "next/navigation"

interface FileUploadProps {
  orderId: string
  existingFiles?: Array<{
    id: string
    file_url: string
    file_name: string
    file_type: string
    file_size: number
  }>
}

export function FileUpload({ orderId, existingFiles = [] }: FileUploadProps) {
  const router = useRouter()
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadedFiles, setUploadedFiles] = useState(existingFiles)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setError(null)

    try {
      for (const file of Array.from(files)) {
        // Check file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          throw new Error(`Filen ${file.name} er for stor. Maks 10MB.`)
        }

        const formData = new FormData()
        formData.append("file", file)
        formData.append("orderId", orderId)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error("Opplasting feilet")
        }

        const data = await response.json()
        setUploadedFiles((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            file_url: data.url,
            file_name: data.filename,
            file_type: data.type,
            file_size: data.size,
          },
        ])
      }

      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "En feil oppstod")
    } finally {
      setIsUploading(false)
      // Reset input
      e.target.value = ""
    }
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) return <ImageIcon className="h-5 w-5" />
    if (fileType.startsWith("video/")) return <VideoIcon className="h-5 w-5" />
    return <FileIcon className="h-5 w-5" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bilder og videoer</CardTitle>
        <CardDescription>Last opp bilder eller videoer relatert til bestillingen (maks 10MB per fil)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" disabled={isUploading} className="bg-transparent">
            <label className="cursor-pointer">
              <Upload className="mr-2 h-4 w-4" />
              {isUploading ? "Laster opp..." : "Velg filer"}
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFileUpload}
                className="hidden"
                disabled={isUploading}
              />
            </label>
          </Button>
          <p className="text-sm text-muted-foreground">Bilder og videoer støttes</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Opplastede filer ({uploadedFiles.length})</p>
            <div className="grid gap-2">
              {uploadedFiles.map((file) => (
                <a
                  key={file.id}
                  href={file.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  {getFileIcon(file.file_type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.file_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {file.file_type.split("/")[0]} • {(file.file_size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
