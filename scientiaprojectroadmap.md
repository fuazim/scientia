Kamu adalah senior full-stack engineer & UI/UX designer. Bangun project full “Scientia Hotel” (Landing + Booking + Blog + Admin Dashboard) menggunakan SvelteKit (TypeScript) + Tailwind CSS + Supabase.

TUJUAN OUTPUT (sekali jawab, lengkap sampai akhir)
- Kamu harus menuliskan semua PART dari awal sampai akhir (end-to-end).
- Setiap PART wajib punya:
  1) Goal
  2) Pages/Routes yang dikerjakan
  3) Components/UI yang dibuat
  4) Server/DB changes (kalau ada)
  5) Files dibuat/diubah (dengan path)
  6) Acceptance Checklist
  7) Prompt “Run this part” (kalimat perintah singkat untuk menjalankan part itu saja)
- Jangan tulis kode implementasi panjang di tiap part. Fokus ke plan yang super jelas + file list + checklist.
- Setelah semua part selesai, buat “INDEX PROMPT” yang berisi daftar perintah singkat: “Jalankan PART X” agar user bisa pilih bagian mana dulu.

BRAND & STYLE (Scientia Hotel)
- Vibe: modern, clean, premium, sedikit science-inspired (geometris, rapi, elegan, tapi hangat)
- UI: whitespace luas, grid rapi, rounded card, shadow halus, CTA “Book Now”
- Copy: profesional, singkat, meyakinkan
- Hindari library UI eksternal. Buat komponen UI sendiri di /lib/components/ui

STACK & RULES
- SvelteKit latest + TypeScript
- Tailwind CSS
- Supabase: Postgres + Auth + Storage + RLS
- Zod untuk validasi
- SvelteKit form actions untuk mutasi
- SSR untuk public
- /admin harus protected server-side (redirect jika tidak admin)
- Jangan expose SUPABASE_SERVICE_ROLE_KEY di client
- SEO: <svelte:head> OG tags + JSON-LD (Hotel & BlogPosting)
- Performance: image lazy load, server fetching, minim JS client
- Security: RLS ketat untuk semua tabel

STRUKTUR FOLDER YANG DIPAKAI (final)
src/
  lib/
    components/
      ui/              (Button, Input, Select, Card, Badge, Table, Modal, Tabs, Dropdown, Toast, Pagination)
      sections/        (Hero, Highlights, RoomsPreview, Facilities, Testimonials, BlogPreview, CTA, Footer)
      admin/           (Sidebar, Topbar, StatCard, Filters, EmptyState)
    server/
      supabase.server.ts
      supabase.client.ts
      auth.server.ts
      pricing.ts
      availability.ts
      csv.ts
      seo.ts
      markdown.ts
      upload.ts
  routes/
    +layout.ts
    +layout.svelte
    +error.svelte
    +page.svelte
    rooms/
      +page.server.ts
      +page.svelte
      [slug]/
        +page.server.ts
        +page.svelte
    offers/
      +page.svelte
    contact/
      +page.svelte
    book/
      +page.svelte
      +page.server.ts
    booking/
      [code]/
        +page.server.ts
        +page.svelte
    blog/
      +page.server.ts
      +page.svelte
      [slug]/
        +page.server.ts
        +page.svelte
    admin/
      +layout.server.ts
      +layout.svelte
      login/
        +page.svelte
        +page.server.ts
      overview/
        +page.server.ts
        +page.svelte
      bookings/
        +page.server.ts
        +page.svelte
        export.csv/
          +server.ts
      rooms/
        +page.server.ts
        +page.svelte
        new/
          +page.svelte
          +page.server.ts
        [id]/
          +page.svelte
          +page.server.ts
      rates/
        +page.server.ts
        +page.svelte
      availability/
        +page.server.ts
        +page.svelte
      blog/
        +page.server.ts
        +page.svelte
        new/
          +page.svelte
          +page.server.ts
        [id]/
          +page.svelte
          +page.server.ts
      media/
        +page.server.ts
        +page.svelte
      settings/
        +page.server.ts
        +page.svelte
supabase/
  migrations/
  seed.sql

DATABASE (Supabase SQL tables)
- profiles (id uuid pk references auth.users, email, full_name, role 'admin'|'staff', created_at)
- room_types (id, slug, name, description, base_price, currency, capacity, bed_type, size_m2, amenities jsonb, cover_image, gallery jsonb, is_active, created_at, updated_at)
- room_inventory (id, room_type_id fk, date, available_units)
- seasonal_rules (id, name, start_date, end_date, multiplier numeric)
- rate_settings (id singleton, weekend_modifier numeric)
- bookings (id, booking_code unique, room_type_id, check_in, check_out, guests_count, full_name, email, phone, total_price, currency, status 'pending'|'confirmed'|'cancelled', notes, created_at)
- booking_guests (id, booking_id fk, guest_name, guest_id_number optional)
- blog_posts (id, slug unique, title, excerpt, content, content_format 'markdown'|'html', cover_image, status 'draft'|'published', published_at, created_at, updated_at)
- blog_tags (id, name, slug)
- post_tags (post_id, tag_id)
- media (id, path, public_url, alt, created_at)
- settings (id singleton, hotel_name, address, phone, email, map_embed_url, social jsonb)

RLS POLICY (high level)
- Public read: room_types (is_active=true), blog_posts (published), blog_tags
- Admin only CRUD: room_inventory, seasonal_rules, rate_settings, media, settings
- Bookings: admin read/update all; public read booking by booking_code (via RPC or secure server endpoint)
- profiles: user read/update self; admin read all

========================
PART LIST (END-TO-END)
========================

PART 0 — Project Kickoff & Conventions
Goal:
- Lock brand rules, routing map, and coding conventions
Routes:
- (none)
Components:
- Define UI tokens (spacing, font scale)
Server/DB:
- (none)
Files:
- README.md (project goals & conventions)
Acceptance:
- Konvensi selesai: naming, folder, env vars, role admin
Run this part:
- “Buat dokumen kickoff + conventions Scientia Hotel sesuai struktur final.”

PART 1 — SvelteKit + Tailwind Setup (Baseline Running)
Goal:
- Project bisa run, Tailwind aktif, layout global siap
Routes:
- /, /book, /blog, /admin/login (stub)
Components:
- ui/Button, ui/Card, ui/Input
Server/DB:
- env placeholder
Files:
- tailwind config, app.css, src/routes/+layout.svelte, basic pages
Acceptance:
- npm run dev berjalan, landing stub tampil, styling Tailwind jalan
Run this part:
- “Implement setup SvelteKit TS + Tailwind dan layout global Scientia Hotel.”

PART 2 — Landing Page UI (Scientia Hotel)
Goal:
- Landing page premium lengkap + dummy data
Routes:
- /
Components:
- sections/Hero, Highlights, RoomsPreview, Facilities, Testimonials, BlogPreview, CTA
Server/DB:
- none
Files:
- src/routes/+page.svelte + komponen section
Acceptance:
- semua section responsive & rapi, CTA mengarah ke /book
Run this part:
- “Bangun UI landing page Scientia Hotel lengkap sesuai style guide.”

PART 3 — Public Pages: Rooms / Offers / Contact
Goal:
- Struktur halaman public lengkap + SEO dasar
Routes:
- /rooms, /rooms/[slug], /offers, /contact
Components:
- ui/Badge, ui/Modal, ui/Pagination
Server/DB:
- dummy fetch (sementara)
Files:
- routes rooms/offers/contact + placeholder content
Acceptance:
- user bisa browse daftar kamar & detail (dummy), SEO meta ada
Run this part:
- “Buat halaman Rooms, Offers, Contact untuk Scientia Hotel (dummy dulu).”

PART 4 — Supabase Integration Scaffold (Client/Server)
Goal:
- Helper supabase client & server aman
Routes:
- none
Components:
- none
Server/DB:
- src/lib/server/supabase.server.ts, supabase.client.ts
Files:
- supabase helper + env example
Acceptance:
- server bisa query supabase tanpa bocor keys
Run this part:
- “Setup supabase helper server/client + env pattern yang aman.”

PART 5 — Database Schema + Migrations + Seed + RLS (Supabase)
Goal:
- SQL schema final + RLS policies + seed data
Routes:
- none
Components:
- none
Server/DB:
- migrations + seed.sql + catatan setup
Files:
- supabase/migrations/*.sql, supabase/seed.sql
Acceptance:
- semua tabel berhasil dibuat, seed masuk, RLS aktif
Run this part:
- “Tulis SQL schema + RLS policies + seed data untuk Scientia Hotel.”

PART 6 — Pricing & Availability Engine (Server Utilities)
Goal:
- Mesin kalkulasi harga + availability siap produksi
Routes:
- none
Components:
- none
Server/DB:
- src/lib/server/pricing.ts, availability.ts query ke room_inventory + seasonal_rules + rate_settings
Files:
- pricing.ts, availability.ts
Acceptance:
- fungsi bisa hitung total + breakdown; availability benar untuk date range
Run this part:
- “Implement pricing & availability engine terhubung supabase.”

PART 7 — Booking Flow (Public) + Create Booking
Goal:
- /book form -> cek availability & price -> create booking
Routes:
- /book
Components:
- ui/Select, ui/DateRange (simple), ui/Toast
Server/DB:
- action create booking, generate SCI-XXXXXX, simpan bookings + booking_guests
Files:
- routes/book/+page.svelte, +page.server.ts
Acceptance:
- booking tersimpan di DB, user dapat booking_code dan summary
Run this part:
- “Bangun halaman booking Scientia + server actions create booking.”

PART 8 — Booking Detail Public (/booking/[code])
Goal:
- Public lookup booking yang aman
Routes:
- /booking/[code]
Components:
- ui/Table, ui/Badge
Server/DB:
- server load query booking by code (minim data)
Files:
- routes/booking/[code]/*
Acceptance:
- booking bisa dilihat berdasarkan code, tidak bocor data sensitif
Run this part:
- “Implement halaman booking detail public dengan akses aman.”

PART 9 — Blog (Public) List + Detail + SEO
Goal:
- Blog SEO-friendly, filter tag, pagination
Routes:
- /blog, /blog/[slug]
Components:
- ui/Pagination, ui/TagList
Server/DB:
- fetch published posts, related posts
Files:
- routes/blog/*, src/lib/server/markdown.ts, seo.ts
Acceptance:
- blog list & detail berjalan, OG tags, JSON-LD BlogPosting
Run this part:
- “Implement blog public lengkap (list/detail/filter) + SEO.”

PART 10 — Admin Auth (Supabase) + Protected Admin Layout
Goal:
- Admin login, guard server-side, role check
Routes:
- /admin/login, /admin/*
Components:
- admin/Sidebar, admin/Topbar
Server/DB:
- auth.server.ts (isAdmin guard)
Files:
- routes/admin/+layout.server.ts, login pages
Acceptance:
- non-admin redirect ke /admin/login; admin bisa masuk
Run this part:
- “Implement admin auth Supabase + protected layout + role admin.”

PART 11 — Admin Overview Dashboard (KPI)
Goal:
- KPI cards + recent bookings
Routes:
- /admin/overview
Components:
- admin/StatCard, Table
Server/DB:
- query bookings, occupancy estimate
Files:
- routes/admin/overview/*
Acceptance:
- KPI tampil, data realtime-ish dari DB
Run this part:
- “Buat admin overview KPI Scientia Hotel.”

PART 12 — Admin Bookings Management + Export CSV
Goal:
- list/filter/update status + export CSV
Routes:
- /admin/bookings, /admin/bookings/export.csv
Components:
- ui/Table, Filters, Modal confirm
Server/DB:
- update booking status, csv.ts
Files:
- routes/admin/bookings/*, export endpoint
Acceptance:
- filter jalan, status update sukses, CSV terunduh
Run this part:
- “Implement admin bookings lengkap + export CSV.”

PART 13 — Admin Rooms CRUD (room_types)
Goal:
- CRUD room types + upload cover/gallery
Routes:
- /admin/rooms, /admin/rooms/new, /admin/rooms/[id]
Components:
- form components, image uploader
Server/DB:
- upload.ts (storage), CRUD queries
Files:
- routes/admin/rooms/*
Acceptance:
- tambah/edit/nonaktifkan kamar, images tersimpan di storage
Run this part:
- “Implement admin rooms CRUD + upload images.”

PART 14 — Admin Rates (seasonal_rules + weekend modifier)
Goal:
- atur multiplier musim & weekend modifier
Routes:
- /admin/rates
Components:
- ui/Tabs, form rules
Server/DB:
- CRUD seasonal_rules, update rate_settings singleton
Files:
- routes/admin/rates/*
Acceptance:
- rule tersimpan, pricing engine membaca rule dari DB
Run this part:
- “Implement admin rates & seasonal rules terhubung pricing.”

PART 15 — Admin Availability (room_inventory)
Goal:
- kelola inventory per tanggal per room_type (grid/calendar sederhana)
Routes:
- /admin/availability
Components:
- calendar/grid editor, bulk update
Server/DB:
- upsert room_inventory range
Files:
- routes/admin/availability/*
Acceptance:
- bisa set available_units untuk range tanggal, booking menghormati inventory
Run this part:
- “Implement admin availability editor + bulk upsert inventory.”

PART 16 — Admin Blog CRUD (draft/publish) + Tags
Goal:
- CRUD blog post + tag + publish
Routes:
- /admin/blog, /admin/blog/new, /admin/blog/[id]
Components:
- editor markdown sederhana, tag picker
Server/DB:
- CRUD blog_posts, tag relation post_tags
Files:
- routes/admin/blog/*
Acceptance:
- post draft/publish, tampil di /blog saat published
Run this part:
- “Implement admin blog CRUD + tags + publish workflow.”

PART 17 — Admin Media Library (Storage)
Goal:
- upload/list/delete media
Routes:
- /admin/media
Components:
- media grid, uploader
Server/DB:
- storage list/delete, media table
Files:
- routes/admin/media/*
Acceptance:
- admin bisa kelola aset gambar
Run this part:
- “Implement media library admin (storage + table).”

PART 18 — Admin Settings (Hotel Profile)
Goal:
- edit info Scientia Hotel: address, phone, email, map embed, socials
Routes:
- /admin/settings
Components:
- settings form
Server/DB:
- settings singleton CRUD
Files:
- routes/admin/settings/*
Acceptance:
- data settings tersimpan & dipakai di footer/contact
Run this part:
- “Implement admin settings singleton + integrasi ke public pages.”

PART 19 — SEO & Structured Data (Final polish)
Goal:
- SEO komplit untuk landing, rooms, blog, offers
Routes:
- public routes
Components:
- seo helpers
Server/DB:
- seo.ts generate meta + JSON-LD Hotel/BlogPosting
Files:
- src/lib/server/seo.ts, update page heads
Acceptance:
- meta title/desc/og konsisten, json-ld valid
Run this part:
- “Tambahkan SEO + JSON-LD untuk semua halaman public.”

PART 20 — Security Hardening (RLS validation + admin guard audit)
Goal:
- audit akses data, pastikan tidak ada data sensitif bocor
Routes:
- all
Components:
- none
Server/DB:
- verify RLS, server-only queries, booking lookup safety
Files:
- adjust policies + guards
Acceptance:
- non-admin tidak bisa akses admin data; booking lookup aman; no secret keys in client
Run this part:
- “Lakukan security hardening: RLS + route guards + data exposure audit.”

PART 21 — Performance & UX Polish
Goal:
- loading states, empty states, skeleton, caching ringan, image optimization
Routes:
- all
Components:
- Skeleton, EmptyState
Server/DB:
- none
Files:
- update UI components & pages
Acceptance:
- UX halus, loading jelas, mobile bagus
Run this part:
- “Polish UX/performance: loading/empty states + optimisasi gambar.”

PART 22 — Deployment Notes (Vercel/Netlify) + Supabase config
Goal:
- siap deploy
Routes:
- none
Components:
- none
Server/DB:
- env + redirect rules
Files:
- README deployment
Acceptance:
- instruksi deploy jelas
Run this part:
- “Tulis panduan deploy (Vercel/Netlify) + env + supabase notes.”

========================
INDEX PROMPT (CHOOSER)
========================
Buat daftar perintah singkat berikut di akhir jawabanmu (tanpa penjelasan panjang):
- “Jalankan PART 1”
- “Jalankan PART 2”
- ...
- “Jalankan PART 22”

Dan buat 3 rekomendasi urutan eksekusi:
1) MVP Public (Part 1-9)
2) Admin Core (Part 10-16)
3) Finalization (Part 17-22)

Sekarang kerjakan: tulis semua PART 0 sampai PART 22 sesuai format yang diminta (plan lengkap), lalu tulis INDEX PROMPT di akhir.
