import { supabaseAdmin } from './server'

export async function uploadUserImage(
  file: Buffer,
  filename: string,
  contentType: string
): Promise<string> {
  const path = `user-uploads/${Date.now()}-${filename}`
  const { error } = await supabaseAdmin.storage
    .from('tryon-images')
    .upload(path, file, { contentType, upsert: false })

  if (error) throw new Error(`Upload failed: ${error.message}`)

  const { data } = supabaseAdmin.storage.from('tryon-images').getPublicUrl(path)
  return data.publicUrl
}

export async function uploadResultImage(
  base64Data: string,
  sessionId: string
): Promise<string> {
  const buffer = Buffer.from(base64Data, 'base64')
  const path = `results/${sessionId}.jpg`

  const { error } = await supabaseAdmin.storage
    .from('tryon-images')
    .upload(path, buffer, { contentType: 'image/jpeg', upsert: true })

  if (error) throw new Error(`Result upload failed: ${error.message}`)

  const { data } = supabaseAdmin.storage.from('tryon-images').getPublicUrl(path)
  return data.publicUrl
}

export async function deleteUserImage(url: string): Promise<void> {
  const path = url.split('/tryon-images/')[1]
  if (!path) return
  await supabaseAdmin.storage.from('tryon-images').remove([path])
}
