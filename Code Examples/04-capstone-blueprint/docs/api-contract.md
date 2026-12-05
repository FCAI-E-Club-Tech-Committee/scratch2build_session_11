# Capstone REST API Contract (Week 6 Alignment)

- **`GET /api/items` -> `200 OK`** | Returns `Array<{ id: number, title: string, category: string, status: string }>`
- **`POST /api/items` -> `201 Created`** | Request Body: `{ title, category }` | Returns created object with `id`
- **Error Envelope (`400` / `404` / `500`)** -> `{ error: string, statusCode: number }`
