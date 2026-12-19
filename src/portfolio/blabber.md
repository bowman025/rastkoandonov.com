---
title: "Blabber"
summary: "A real-time messaging app built with Socket.io."
stack:
  [
    "JavaScript",
    "React",
    "React Router",
    "Node.js",
    "Express",
    "Prisma",
    "Socket.io",
  ]
repoUrl: "https://github.com/bowman025/project-messaging-app"
demoUrl: "https://project-messaging-app.netlify.app/"
featured: false
order: 2
---

**Blabber (Project: Messaging App)** is a full-stack real-time messaging application built as a practice project for [The Odin Project](https://www.theodinproject.com/lessons/nodejs-messaging-app).

The goal was to design and implement a production-style messaging system with **real-time updates, optimistic UI, and a clean separation between transport, state, and persistence layers**.

## 🚀 Key Highlights

- Real-time messaging using Socket.io with per-conversation rooms
- Optimistic UI updates with server reconciliation (`tempId` pattern)
- Hybrid architecture: REST API for persistence + WebSockets for live updates
- Shared validation layer (Zod) across client and server
- Cursor-based pagination for scalable message history
- Presence and typing indicators with real-time synchronization
- Secure image uploads via signed Cloudinary flows
- Monorepo architecture with shared packages

## 🧠 Architecture Overview

The application uses a **hybrid REST + WebSocket model**:

- **REST API (Express)**

  - Authentication, conversations, message history
  - Data persistence and validation

- **WebSockets (Socket.io)**

  - Real-time message delivery
  - Typing indicators and presence updates
  - Event-based synchronization across clients

- **Database (PostgreSQL + Prisma)**

  - Persistent storage for users, conversations, and messages
  - Cursor-based pagination for efficient message loading

- **Media Storage (Cloudinary)**

  - Signed upload flow for secure client-side image uploads

- **Frontend (React + Zustand)**

  - Global state split by domain (auth, conversations, messages, presence, typing)
  - Synchronization between REST data and WebSocket events

## 🔄 Real-Time Event Model

Core socket events:

- `message:send` → persist → broadcast `message:new`
- `typing:start` / `typing:stop` → ephemeral indicators
- `presence:online` / `presence:offline` → user presence
- `conversation:participant_left` → membership updates

### Design Notes

- Conversations are isolated using Socket.io rooms
- Presence and typing are **ephemeral (in-memory)**
- Messages are persisted before broadcast for consistency
- Optimistic UI ensures low-latency UX

## ⚙️ Engineering Decisions

### Hybrid REST + WebSocket Architecture

REST handles durable state, while WebSockets handle real-time updates.
This keeps persistence concerns separate from UI synchronization.

### Optimistic UI

Messages are rendered immediately and later reconciled with the server using a `tempId`.
This improves responsiveness without sacrificing consistency.

### Multi-Socket Presence Handling

Users may have multiple active connections (tabs/devices).
Presence is tracked per user to avoid incorrect offline states.

### State Separation (Zustand)

State is split into domain-specific stores:

- conversations (metadata + unread counts)
- messages (active thread)
- presence (online users)
- typing (ephemeral state)

## 🧩 Features

- JWT authentication (Passport.js local strategy)
- Direct messages & group conversations
- Image and avatar uploads (Cloudinary, signed uploads)
- Typing indicators and online presence
- Infinite scroll (cursor-based pagination)
- Unread message indicators
- Conversation management (leave/delete)
- Dark/light theme toggle
- Rate limiting on authentication endpoints

## 🏗️ Tech Stack

### Monorepo

- npm workspaces:

  - `apps/server`
  - `apps/client`
  - `packages/db`
  - `packages/zod-schemas`
  - `packages/eslint-config`

### Backend (`apps/server`)

- Node.js + Express (ESM)
- Socket.io
- Passport.js (local strategy)
- JWT (`jsonwebtoken`)
- Prisma ORM + PostgreSQL
- Zod validation
- Cloudinary
- Helmet + express-rate-limit

### Frontend (`apps/client`)

- React + Vite
- React Router (data APIs)
- Zustand
- socket.io-client
- react-hook-form + Zod
- date-fns, clsx

### Shared Packages

- `packages/db` — Prisma schema, client, migrations, seed
- `packages/zod-schemas` — shared validation schemas
- `packages/eslint-config` — shared lint config

## 📁 Project Structure

```text
project-messaging-app/
├── apps/
│   ├── server/
│   └── client/
├── packages/
│   ├── db/
│   ├── eslint-config/
│   └── zod-schemas/
├── package.json
├── render.yaml
└── netlify.toml
```

## ⚠️ Known Limitations

- Single-instance Socket.io (no Redis adapter for scaling)
- Presence is in-memory and resets on server restart
- No strict ordering guarantees beyond timestamps
- No end-to-end encryption
- No offline message queueing

## 🧪 Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL

### Installation

```bash
git clone https://github.com/bowman025/project-messaging-app.git
cd project-messaging-app
npm install
```

### Environment Variables

**Server (`apps/server/.env`):**

```bash
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/messaging_app
TEST_DATABASE_URL=postgresql://user:password@localhost:5432/messaging_app_test
JWT_SECRET=your_jwt_secret_min_32_chars
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Client (`apps/client/.env`):**

```bash
VITE_API_URL=
```

### Database Setup

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

### Development

```bash
npm run dev
```

### Testing

```bash
npm test
```

## 🚀 Deployment

- Frontend: Netlify
- Backend: Render
- Database: Neon (PostgreSQL)

## 📌 Summary

This project focuses on building a **real-time messaging system** with emphasis on:

- event-driven architecture
- client/server synchronization
- low-latency user experience
- clean separation of concerns

Built as part of **The Odin Project** curriculum as a hands-on exploration of real-time systems in a modern full-stack JavaScript environment.
