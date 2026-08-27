# 📺 Esmail Electronics - Shop & Maintenance Management System

A modern full-stack Electronics Retail Store, Point of Sale (POS), and Workshop Device Repair Lifecycle Management System.

---

## 🚀 Features

- **🛍️ Client Storefront**:
  - Interactive product catalog (Smart TVs, Laptops, Phones, Satellite Decoders, OEM Spare Parts).
  - Instant live product search & category filtering.
  - Interactive Product Details & Specification modal popups.
  - Slide-out shopping cart with local / cash checkout.
- **🔍 Live Repair Ticket Tracker**:
  - Real-time 4-stage visual progress stepper (*Received ➔ Diagnosing ➔ In Repair ➔ Ready for Pickup*).
  - Instant ticket & phone search with 1-click demo presets.
- **🔧 Self-Service Repair Booking**:
  - Online repair intake form generating instant tracking tickets.
- **🛡️ Staff & Admin Management Hub**:
  - Role-based authentication (`ADMIN`, `OWNER`, `TECHNICIAN`, `SALES`, `RECEPTIONIST`).
  - Product catalog manager with image uploads and stock controls.
  - Workshop Repair Kanban & ticket lifecycle manager.
  - POS cashier register with printable 80mm thermal receipts.
  - Customer CRM and Device history directory.
- **🌓 Dual Dark & Light Mode Theme**.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Lucide Icons, Canvas Confetti, Axios.
- **Backend**: Laravel 12 (PHP 8.2), MySQL / SQLite.

---

## 💻 Quick Start

### 1. Backend Setup (Laravel API)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```
Backend API will be running on `http://127.0.0.1:8000`.

### 2. Frontend Setup (React SPA)
```bash
cd frontend
npm install
npm run dev
```
Frontend will be running on `http://localhost:3000`.

---

## 👥 Demo Staff Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **System Admin** | `admin@electrotech.com` | `password123` |
| **Lead Technician** | `tech@electrotech.com` | `password123` |
| **Shop Owner** | `owner@electrotech.com` | `password123` |
| **Sales / POS** | `sales@electrotech.com` | `password123` |
