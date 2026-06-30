# Hướng dẫn setup n8n Workflow

## Workflow: Virtual Try-On với Gemini

### Bước 1: Tạo Webhook node
- Trigger: Webhook
- HTTP Method: POST
- Path: `tryon`
- URL đầy đủ sẽ là: `https://workflow.ants.tech/webhook/tryon`
- Copy URL này vào `.env.local` → `N8N_WEBHOOK_URL`

### Bước 2: HTTP Request node — Gọi Gemini API
- URL: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key={{ $env.GEMINI_API_KEY }}`
- Method: POST
- Body (JSON):
```json
{
  "contents": [{
    "parts": [
      {
        "text": "Bạn là AI chuyên ghép quần áo. Hãy tạo ảnh người mặc trang phục này:\n- Giữ nguyên khuôn mặt, tư thế, background của người trong ảnh 1\n- Ghép sản phẩm '{{ $json.product_name }}' từ ảnh 2 lên người\n- Kết quả phải trông tự nhiên, thực tế\nTrả về ảnh kết quả."
      },
      {
        "inline_data": {
          "mime_type": "image/jpeg",
          "data": "{{ $json.user_image_base64 }}"
        }
      },
      {
        "inline_data": {
          "mime_type": "image/jpeg",
          "data": "{{ $json.product_image_base64 }}"
        }
      }
    ]
  }],
  "generationConfig": {
    "responseModalities": ["image", "text"]
  }
}
```

### Bước 3: Download images node (trước Gemini)
Dùng 2 HTTP Request nodes để download ảnh từ URL rồi convert sang base64:
- Download user image từ `{{ $json.user_image_url }}`
- Download product image từ `{{ $json.product_image_url }}`
- Convert binary → base64

### Bước 4: Upload result & Update session
- Upload ảnh kết quả lên Supabase Storage
- PATCH `https://your-app.vercel.app/api/tryon/{{ $json.session_id }}`
  ```json
  {
    "status": "done",
    "result_url": "{{ result_image_url }}",
    "processing_ms": "{{ $execution.duration }}"
  }
  ```

### Bước 5: Respond to Webhook
```json
{ "success": true }
```

## Biến môi trường trong n8n
Thêm vào Settings > Variables:
- `GEMINI_API_KEY`: key từ Google AI Studio
- `SUPABASE_URL`: URL Supabase của bạn
- `SUPABASE_SERVICE_KEY`: service role key
