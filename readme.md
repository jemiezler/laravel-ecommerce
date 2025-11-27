# Laravel E-Commerce

A full-stack multi-role e-commerce platform (Admin / Vendor / Customer) built with **Laravel**, **React (Vite)** and **MySQL** — designed for learning and real-world practice.

---

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Install](#quick-install)
- [Environment (.env) Example](#environment-env-example)
- [Database (tables overview)](#database-tables-overview)
- [API Endpoints (sample)](#api-endpoints-sample)
- [Scripts](#scripts)
- [Testing](#testing)
- [Seeding](#seeding)
- [Deployment notes](#deployment-notes)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- Multi-role authentication: Admin, Vendor, Customer  
- Vendor dashboard: product CRUD, stock, orders, payouts  
- Product catalog: categories, variants, images, search & filters  
- Cart, checkout, coupons, shipping calculation  
- Order lifecycle: placed → processing → shipped → delivered  
- Payments & webhooks (Stripe/PayPal/PromptPay/Omise - optional)  
- Reviews & ratings, basic analytics, and admin controls  
- REST API (Sanctum) for SPA / mobile clients  
- Queue jobs, events & broadcasting-ready

---

## Tech Stack
- Backend: Laravel (latest LTS)
- Frontend: React + Vite (or Blade if preferred)
- DB: MySQL / MariaDB
- Cache & Queue: Redis (optional)
- Realtime: Laravel WebSockets / Pusher (optional)
- Auth: Laravel Breeze / Fortify (recommended)

---

## Quick Install

```bash
# clone
git clone https://github.com/yourname/laravel-ecommerce.git
cd laravel-ecommerce

# PHP deps
composer install

# JS deps
npm install

# copy env
cp .env.example .env
php artisan key:generate

# update .env with DB credentials, then
php artisan migrate --seed

# build assets (dev)
npm run dev

# run app
php artisan serve
```

---

## Environment (.env) Example

```bash
APP_NAME="Laravel E-Commerce"
APP_ENV=local
APP_KEY=base64:generated_by_php_artisan_key_generate
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_ecommerce
DB_USERNAME=root
DB_PASSWORD=secret

BROADCAST_DRIVER=log
CACHE_DRIVER=file
QUEUE_CONNECTION=database
SESSION_DRIVER=file
SANCTUM_STATEFUL_DOMAINS=localhost
```