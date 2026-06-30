'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Camera, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props {
  onUpload: (url: string) => void
}

export default function PhotoUploader({ onUpload }: Props) {
  const [preview, setPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const uploadFile = async (file: File) => {
    setUploading(true)
    setError(null)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      if (!res.ok) throw new Error('Upload thất bại')
      const { url } = await res.json()
      onUpload(url)
    } catch (e) {
      setError('Không thể upload ảnh. Vui lòng thử lại.')
    } finally {
      setUploading(false)
    }
  }

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (!file) return
      const objectUrl = URL.createObjectURL(file)
      setPreview(objectUrl)
      uploadFile(file)
    },
    []
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  const reset = () => {
    setPreview(null)
    setError(null)
  }

  if (preview) {
    return (
      <div className="relative">
        <img src={preview} alt="Ảnh của bạn" className="w-full rounded-xl object-cover max-h-96" />
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/40">
            <div className="flex flex-col items-center gap-2 text-white">
              <Loader2 className="h-8 w-8 animate-spin" />
              <span className="text-sm">Đang upload...</span>
            </div>
          </div>
        )}
        {!uploading && (
          <button
            onClick={reset}
            className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {error && (
          <div className="mt-2 text-sm text-red-500">{error}</div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition-colors',
          isDragActive
            ? 'border-zinc-900 bg-zinc-50'
            : 'border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50'
        )}
      >
        <input {...getInputProps()} />
        <Upload className="mb-3 h-8 w-8 text-zinc-400" />
        <p className="font-medium text-zinc-700">Kéo thả hoặc click để upload</p>
        <p className="mt-1 text-xs text-zinc-400">JPG, PNG tối đa 10MB</p>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200" />
        </div>
        <div className="relative flex justify-center text-xs text-zinc-400">
          <span className="bg-white px-2">hoặc</span>
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          const input = document.createElement('input')
          input.type = 'file'
          input.accept = 'image/*'
          input.capture = 'user'
          input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0]
            if (file) {
              const url = URL.createObjectURL(file)
              setPreview(url)
              uploadFile(file)
            }
          }
          input.click()
        }}
      >
        <Camera className="h-4 w-4" />
        Chụp ảnh từ camera
      </Button>

      <p className="text-center text-xs text-zinc-400">
        Ảnh sẽ được xóa tự động sau 24 giờ
      </p>
    </div>
  )
}
