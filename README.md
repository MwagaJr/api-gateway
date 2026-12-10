# API Gateway & Tester

A Postman-style tool for building, sending and saving API requests. A **React** front end lets you compose requests; a **Laravel** back end forwards them to the target API, logs every call, and stores saved requests.

---

## 🚀 Features

- **Request builder**: choose the method (GET, POST, PUT, DELETE), enter a URL, and edit headers, query parameters and a JSON body
- **Gateway forwarding**: the Laravel back end sends the request on your behalf and returns the status, duration, response headers and body
- **Saved requests**: name and save any request; saved requests appear in the **Collections** sidebar and load back into the editor with one click
- **History**: every request you send in the session is listed in the History panel
- **Request logging**: each forwarded call is stored in the `request_logs` table (method, URL, headers, body, response, status code, duration) and written to the Laravel log
- **Sample endpoints** for trying it out: ping, echo, a token-protected endpoint and a simulated server error

---

## 📁 Project Structure

```
api-gateway/
├── gateway-backend/          # Laravel API (forwarding, logging, saved requests)
├── gateway-frontend-react/   # React + Vite user interface
└── README.md
```

---

## 🛠 Technologies

**Back end:** Laravel 12 · PHP 8.2+ · MySQL (SQLite works for local testing) · Laravel HTTP client
**Front end:** React 19 · Vite · Axios

---

## ⚙️ Installation

### 1. Back end

```bash
git clone https://github.com/MwagaJr/api-gateway.git
cd api-gateway/gateway-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve          # http://localhost:8000
```

### 2. Front end

```bash
cd ../gateway-frontend-react
npm install
npm run dev                # http://localhost:5173
```

The front end calls `http://localhost:8000` by default. To use another address, create `gateway-frontend-react/.env` with:

```
VITE_API_URL=http://your-backend-host
```

CORS allows `http://localhost:5173` (see `gateway-backend/config/cors.php`).

---

## 🔌 Back-end Endpoints

| Method | Endpoint                 | Description |
|--------|--------------------------|-------------|
| POST   | `/api/gateway/send`      | Forward a request. Body: `method`, `url`, `headers`, `query_params`, `body` |
| GET    | `/api/collections`       | List saved requests (newest first) |
| POST   | `/api/collections/save`  | Save a request. Body: `name`, `method`, `url`, `headers`, `query_params`, `body` |
| GET    | `/api/sample/ping`       | Health check |
| POST   | `/api/sample/echo`       | Echoes back the method, headers, query and body |
| GET    | `/api/sample/secure`     | Returns 200 with header `Authorization: Bearer test-token-123`, otherwise 401 |
| GET    | `/api/sample/error`      | Simulated 500 error |

---

## 🌍 How It Works

```
React UI  →  Laravel gateway (/api/gateway/send)  →  Target API
                    │
                    └─ stores the call in request_logs
```

> **Tip:** when trying the sample endpoints locally, run a second back-end instance (for example `php artisan serve --port=8002`) and send requests to it. PHP's built-in server handles one request at a time, so the gateway can't call itself on the same port.

---

## 🧭 Planned

- User authentication and role-based access to the gateway
- Grouping saved requests into named collections
- Request-log viewer in the UI
- Rate limiting and Docker support

---

## 👤 Author

Alex Mwaga, Full-Stack Developer (Laravel, React, Angular, Spring Boot)
📧 alexmwaga17@gmail.com
