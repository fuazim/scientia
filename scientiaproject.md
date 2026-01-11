Kamu adalah senior full-stack engineer sekaligus UI/UX designer. Bangun aplikasi “Scientia Hotel” berupa Landing Page + Booking + Blog + Admin Dashboard menggunakan SvelteKit (TypeScript) + Tailwind CSS + Supabase.

BRAND
- Nama hotel: Scientia Hotel
- Brand vibe: modern, clean, premium, sedikit “science-inspired” (rapi, geometris, elegan), tapi tetap hangat untuk hospitality
- Tone copywriting: profesional, singkat, meyakinkan
- Guideline visual:
  - banyak whitespace, grid rapi
  - card rounded, shadow halus
  - CTA jelas: “Book Now”
  - 1 accent color elegan (misalnya teal / emerald / blue) + warna netral
  - ikon minimal, tidak ramai

TARGET OUTPUT
1) Arsitektur & folder structure proyek
2) Daftar halaman (public + admin) dan daftar komponen UI
3) Database schema Supabase (SQL) + RLS policies
4) Milestones implementasi (MVP -> v1)
5) Kode contoh minimal yang konsisten:
   - public layout (navbar/footer)
   - booking page + server action create booking
   - blog list/detail
   - admin login + protected admin layout
   - admin bookings list + update status
6) Instruksi run lokal + env vars

STACK & ATURAN
- Framework: SvelteKit latest + TypeScript
- Styling: Tailwind CSS (buat komponen sendiri: Button, Input, Card, Badge, Table, Modal)
- Backend: Supabase (Postgres, Auth, Storage, RLS)
- Validasi: Zod
- Mutasi data: SvelteKit form actions (server)
- SEO: SSR untuk public pages + <svelte:head> lengkap, OG tags, JSON-LD
- Performance: lazy load gambar, caching query yang aman, hindari client-only heavy
- Security: semua /admin protected server-side, RLS ketat, role admin via profiles table

PUBLIC PAGES (Landing)
Routes:
- / (Landing)
- /rooms (list room types + detail modal/route)
- /offers (promo)
- /book (booking flow)
- /blog (list blog)
- /blog/[slug] (detail)
- /booking/[code] (public booking detail minimal)
- /contact

Landing sections / (Scientia Hotel):
- Navbar (Rooms, Facilities, Offers, Blog, Contact, Book Now)
- Hero: headline + subheadline + primary CTA Book Now + secondary CTA Explore Rooms
- Highlights: 3-4 kartu keunggulan (mis. strategic location, comfy rooms, meeting-ready, wellness)
- Rooms preview: 3-4 room cards
- Facilities: grid ikon (Gym, Pool, Restaurant, Meeting Room, Spa, Wi-Fi, etc)
- Testimonials: 4-6 items
- Location: map embed placeholder + address/contact
- Blog preview: 3 latest posts
- Footer: links + social + newsletter optional

BOOKING FEATURES
- /book:
  - input: check-in date, check-out date, guest count, room type
  - availability check berdasarkan inventory per tanggal
  - pricing engine:
    - base_price per room_type
    - weekend_modifier (mis. +10-20%)
    - seasonal_rules (date range multiplier)
    - optional promo code (boleh placeholder)
  - result: tampilkan total price, breakdown, dan tombol “Confirm Booking”
  - create booking: bookings table + booking_guests table
  - generate booking_code unik (mis. SCI-XXXXXX)
  - status: pending / confirmed / cancelled
- /booking/[code]:
  - public view minimal: name, dates, room type, guest count, total, status
  - jangan expose data sensitif
- Email confirmation: buat interface service (placeholder), cukup siap untuk integrasi (SendGrid/Mailgun) nanti

BLOG FEATURES
- /blog:
  - list published posts, search by keyword
  - filter tag/category
  - pagination sederhana
- /blog/[slug]:
  - render konten (markdown atau html safe)
  - SEO meta + OG image
  - related posts
- Admin bisa CRUD posts + upload cover image ke Supabase Storage
- Support draft/publish + scheduled_at optional

ADMIN DASHBOARD (/admin)
- /admin/login (Supabase Auth email/password)
- Admin layout:
  - sidebar: Overview, Bookings, Rooms, Rates & Availability, Blog, Media, Settings
  - topbar: search optional + profile dropdown
- Modules:
  1) Overview: KPI (bookings today, occupancy rate, revenue estimate, latest bookings)
  2) Bookings:
     - table list, filter status, filter date range
     - update status (pending/confirmed/cancelled)
     - export CSV endpoint
  3) Rooms:
     - CRUD room_types (name, capacity, bed type, size, amenities, base_price, images)
  4) Rates & Availability:
     - weekend modifier global
     - seasonal_rules CRUD (name, start_date, end_date, multiplier)
     - blackout dates / closed dates optional
     - room_inventory per date per room_type (set available_units)
  5) Blog:
     - CRUD posts, editor sederhana, tag
  6) Media:
     - upload/list/delete images (storage)
  7) Settings:
     - hotel profile: address, phone, email, social links, map embed URL

DATABASE (Supabase)
Buat schema SQL untuk tabel:
- profiles (id uuid, email, full_name, role: 'admin'|'staff')
- room_types (id, slug, name, description, base_price, capacity, bed_type, size_m2, amenities jsonb, cover_image, gallery jsonb, is_active)
- room_inventory (id, room_type_id, date, available_units)
- seasonal_rules (id, name, start_date, end_date, multiplier numeric)
- rate_settings (id singleton, weekend_modifier numeric)
- bookings (id, booking_code unique, room_type_id, check_in, check_out, guests_count, full_name, email, phone, total_price, currency, status, notes, created_at)
- booking_guests (id, booking_id, guest_name, guest_id_number optional)
- blog_posts (id, slug unique, title, excerpt, content, cover_image, status 'draft'|'published', published_at, created_at, updated_at)
- blog_tags (id, name, slug)
- post_tags (post_id, tag_id)
- media (id, path, url, created_at)

RLS POLICIES (WAJIB)
- profiles: user bisa read/update profil sendiri; admin bisa read semua
- room_types: public read only untuk is_active=true; admin CRUD
- room_inventory/seasonal_rules/rate_settings: admin only
- bookings: admin bisa read/update semua; public hanya bisa read booking tertentu via booking_code (pakai view atau function yang aman)
- blog_posts: public read hanya published; admin CRUD semua
- media: admin only

ROUTING & STRUKTUR FOLDER (SUGGESTION)
Gunakan struktur:
src/
  lib/
    components/
      ui/ (Button, Input, Card, Badge, Table, Modal, Dropdown)
      sections/ (Hero, RoomsPreview, Facilities, Testimonials, BlogPreview, Footer)
      admin/ (Sidebar, Topbar, StatCard)
    server/
      supabase.ts
      auth.ts (admin guard)
      pricing.ts
      availability.ts
      csv.ts
  routes/
    +layout.svelte
    +layout.ts
    +page.svelte
    rooms/+page.svelte
    offers/+page.svelte
    contact/+page.svelte
    book/+page.svelte
    book/+page.server.ts
    booking/[code]/+page.server.ts
    booking/[code]/+page.svelte
    blog/+page.server.ts
    blog/+page.svelte
    blog/[slug]/+page.server.ts
    blog/[slug]/+page.svelte
    admin/
      +layout.server.ts (protect)
      +layout.svelte
      login/+page.svelte
      login/+page.server.ts
      bookings/+page.server.ts
      bookings/+page.svelte
      (lanjut rooms, rates, blog, media, settings)

MILESTONES
- MVP (public):
  - Landing UI lengkap + rooms preview
  - Blog list/detail (dummy dulu)
  - Booking page UI + create booking ke Supabase
- V1 (admin):
  - Auth admin + protected layout
  - Admin bookings management
  - Blog CRUD + publish
- V1.1:
  - Rates & availability editor
  - Rooms CRUD + media upload
  - KPI overview + export CSV

KODE CONTOH MINIMAL (HARUS ADA DI OUTPUT)
Berikan contoh file berikut (minimal working):
- src/lib/server/supabase.ts
- src/routes/+layout.svelte (navbar/footer public)
- src/routes/book/+page.svelte
- src/routes/book/+page.server.ts (actions create booking + zod)
- src/routes/blog/+page.server.ts & +page.svelte (fetch published posts)
- src/routes/blog/[slug]/+page.server.ts & +page.svelte
- src/routes/admin/login/+page.svelte & +page.server.ts (sign in)
- src/routes/admin/+layout.server.ts (admin guard)
- src/routes/admin/bookings/+page.server.ts & +page.svelte (list + update status)

INSTRUKSI RUN LOKAL
Tulis langkah:
- init project, install deps
- set env vars: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (server-only)
- jalankan migrations SQL
- npm run dev

PENTING
- Mulai dari MVP dulu (tanpa payment), tapi siapkan tempat untuk integrasi payment di masa depan
- Semua kode harus konsisten TypeScript + SvelteKit patterns
- Jangan bikin asumsi external library berlebihan; tetap ringan
- Output harus rapi, terstruktur, dan bisa langsung dicopy untuk vibe coding.

Sekarang kerjakan: tampilkan arsitektur, schema SQL + RLS, list page/components, lalu kode contoh minimal untuk MVP + admin bookings. Jangan lewati bagian keamanan.
