# 🟣 Zolilo v2 — WhatsApp Automation SaaS Platform

Full-stack MVP with JWT auth, multi-business support, real bot flows, Socket.io, and Meta WhatsApp Cloud API.

---

## 📁 Structure

```
zolilo-v2/
├── server/          Node.js + Express backend
│   ├── flows/       guestHouseFlow.js, salonFlow.js
│   ├── models/      User, Business, Customer, Conversation
│   ├── routes/      auth, businesses, conversations, webhook, admin, optimizer
│   ├── services/    whatsapp.js (Graph API)
│   └── index.js     Server + Socket.io
└── client/          React + Tailwind frontend
    └── src/pages/   Landing, AuthPage, AdminDash, BusinessDash, ChatPage,
                     OptimizerPage, Privacy, Terms
```

---

## ⚙️ Setup

### Server

```bash
cd server
cp .env.example .env     # Fill in credentials
npm install
npm run dev              # http://localhost:5000
```

### Client

```bash
cd client
npm install
npm start                # http://localhost:3000
```

---

## 🔑 Environment Variables

```env
# server/.env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/zolilo
JWT_SECRET=zolilo_super_secret_jwt_key_2024
CLIENT_URL=http://localhost:3000

WHATSAPP_TOKEN=EAARnUX6...       # Meta Dashboard → WhatsApp → API Setup
PHONE_NUMBER_ID=106631387...     # Meta Dashboard → WhatsApp → API Setup
VERIFY_TOKEN=zolilo_webhook_verify_2024
```

---

## 👤 Auth

| Role  | How to access |
|-------|---------------|
| Admin | `admin@zolilo.com` / `admin123` |
| Owner | Sign up via /auth page |

---

## 🌐 Pages

| Page | Route/State | Who sees it |
|------|-------------|-------------|
| Landing | default | Public |
| Login/Signup | auth state | Public |
| Admin Dashboard | after admin login | Admin only |
| Business Dashboard | after owner login | Owners |
| Chat Page | conversation detail | Owners |
| Optimizer | from dashboard nav | Owners |
| Privacy Policy | privacy state | Public |
| Terms | terms state | Public |

---

## 📡 Webhook Setup (Local with ngrok)

```bash
ngrok http 5000
# Copy: https://xxxx.ngrok-free.app

# Meta Dashboard → WhatsApp → Configuration → Webhooks
# Callback URL:  https://xxxx.ngrok-free.app/webhook
# Verify Token:  zolilo_webhook_verify_2024
# Subscribe to:  messages
```

---

## 🤖 Bot Flows

### Guest House
```
"hi" → Menu → 1 (Book Room) → Room Type → Date → Confirm YES → ✓ Booking
               2 (Enquiry) → Contact info
```

### Salon
```
"hi" → Menu → Service (1-4) → Date → Time Slot → Confirm YES → ✓ Appointment
```

**Global reset:** Type `hi`, `hello`, `hey`, `start`, or `menu` at any point.

---

## 🔌 API Endpoints

```
POST /api/auth/signup          Register owner
POST /api/auth/login           Login (any role)
GET  /api/auth/me              Current user (protected)

GET  /api/businesses           Owner's businesses
POST /api/businesses           Create business

GET  /api/conversations        All conversations (filter: ?businessId=)
GET  /api/conversations/:id    Single conversation
POST /api/conversations/send   Manual send from dashboard
GET  /api/conversations/stats/:bizId  Stats for dashboard

GET  /api/admin/stats          Platform stats (admin only)
GET  /api/admin/businesses     All businesses (admin only)
GET  /api/admin/users          All owners (admin only)

POST /api/optimizer            Generate Google Business content

GET  /webhook                  Meta verification
POST /webhook                  Receive WhatsApp messages
```

---

## 🧪 Test Webhook Without WhatsApp

```bash
curl -X POST http://localhost:5000/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "object": "whatsapp_business_account",
    "entry": [{
      "changes": [{
        "value": {
          "metadata": { "phone_number_id": "YOUR_PHONE_NUMBER_ID" },
          "messages": [{
            "from": "919876543210",
            "id": "wamid.test001",
            "type": "text",
            "timestamp": "1700000000",
            "text": { "body": "hi" }
          }]
        }
      }]
    }]
  }'
```

---

## ✅ Success Criteria Checklist

- [x] Register businesses (owner signup → create business)
- [x] Receive WhatsApp message (webhook POST)
- [x] Run bot flow (guest house + salon flows)
- [x] Send replies (Graph API)
- [x] Show conversation in dashboard (real-time via Socket.io)
- [x] Manual send from dashboard
- [x] Admin panel with stats
- [x] Google Business Optimizer
- [x] Privacy Policy + Terms pages
- [x] JWT auth with bcrypt passwords
