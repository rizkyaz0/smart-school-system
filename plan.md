# Plan (DeepSeek-Ready): Redesign UI + Migrasi shadcn — absensi-web

> **Versi ini ditulis untuk dieksekusi agent model murah (DeepSeek).** Setiap task ATOMIK, berurutan, dengan perintah persis + gerbang verifikasi. JANGAN melompati urutan. JANGAN paralel. Kerjakan T1 → T2 → ... satu per satu.

---

## ATURAN WAJIB (baca dulu, patuhi di SETIAP task)

1. **Working dir**: `/Users/masjayz/Documents/Projects/absensi-web`. Semua path relatif ke sini.
2. **Stack TETAP**: React 18, **Tailwind v4** (`@import "tailwindcss"` + `@theme inline`), Vite. **DILARANG** memakai sintaks Tailwind v3 (`@tailwind base;`, `theme.extend.colors` untuk token shadcn, file `tailwind.config` versi lama). Animasi pakai **`tw-animate-css`**, BUKAN `tailwindcss-animate`.
3. **DILARANG menjalankan `npx shadcn init`** (interaktif + akan menimpa `src/index.css`). Konfigurasi sudah disiapkan manual di task bawah. Komponen ditambah hanya dengan `npx shadcn@latest add <nama> --yes --overwrite`.
4. **Gerbang build**: setiap selesai satu task yang mengubah kode, jalankan `npm run build`. **Jika ERROR → BERHENTI, perbaiki HANYA file pada task itu, jangan lanjut.** Jangan mengarang perbaikan di file lain.
5. **Jangan mengubah file di luar yang disebut task.** Jangan menyentuh `src/services/*`, `src/mocks/*`, `src/types/*` (logika & data tetap).
6. **Bahasa kode**: komentar/label UI boleh Indonesia, tapi nama variabel/komponen tetap English (ikuti gaya repo).
7. Jika sebuah komponen lama dipakai dengan API lama setelah ditimpa shadcn → ikuti **TABEL MAPPING (T6)** untuk memperbaikinya. Jangan menebak.

---

## RINGKAS KONDISI AWAL (fakta, jangan diubah asumsinya)
- Komponen UI sekarang **custom** di `src/components/ui/` (bukan shadcn). API beda: `Card` punya prop `padding`; `Button` punya `variant="primary"`; `Badge` variant `success|warning|danger|info|neutral`.
- Belum ada `src/lib/utils.ts`, belum ada `cn()`, belum ada Radix/cva.
- `components.json` ada tapi alias `ui`/`lib` belum lengkap, `baseColor: slate`.
- Token warna di `src/index.css` pakai pola `hsl(var(--x))` di dalam `@theme inline` + `:root`/`.dark`. **Pola ini DIPERTAHANKAN** (jangan ganti ke oklch).
- Rute: `/`, `/students`, `/students/:id`, `/teachers`, `/teachers/:id`, `/classes`, `/classes/:id`, `/curriculum`, `/attendance`, `/attendance/live`, `/attendance/history`, `/reports`, `/settings`.

---

# FASE 1 — TASKS ATOMIK (eksekusi sekarang)

## T1 — Install dependency dasar
Jalankan persis:
```bash
cd /Users/masjayz/Documents/Projects/absensi-web
npm install clsx tailwind-merge class-variance-authority tw-animate-css
```
**Verifikasi**: perintah selesai tanpa error; `package.json` berisi 4 paket itu.

## T2 — Buat util `cn()`
Buat file **`src/lib/utils.ts`** isi PERSIS:
```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```
**Verifikasi**: file ada. (Belum perlu build.)

## T3 — Perbarui `components.json`
Ganti isi **`components.json`** menjadi PERSIS:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```
**Verifikasi**: JSON valid (tidak ada koma menggantung).

## T4 — Tulis design tokens (adaptasi gaya reference) ke `src/index.css`
Ganti SELURUH isi **`src/index.css`** dengan konten berikut PERSIS. (Mempertahankan pola `hsl(var())`, menambah token `--lime`, radius lebih besar, shadow lembut, dan baris `@import "tw-animate-css";`.)
```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-lime: hsl(var(--lime));
  --color-lime-foreground: hsl(var(--lime-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));

  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 4px);
  --radius-sm: calc(var(--radius) - 8px);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);

  --font-family-sans: Inter, system-ui, -apple-system, sans-serif;
  --font-family-mono: JetBrains Mono, Fira Code, monospace;

  --shadow-card: 0 1px 2px 0 rgb(16 24 40 / 0.04), 0 4px 16px -4px rgb(16 24 40 / 0.06);
  --shadow-card-hover: 0 2px 4px 0 rgb(16 24 40 / 0.05), 0 8px 28px -6px rgb(16 24 40 / 0.10);
  --shadow-floating: 0 8px 40px -8px rgb(16 24 40 / 0.12);
  --shadow-sidebar: 0 8px 40px -8px rgb(16 24 40 / 0.08);
  --shadow-header: 0 1px 2px 0 rgb(16 24 40 / 0.04);

  --animate-pulse-dot: pulse-dot 1.5s ease-in-out infinite;
  --animate-slide-in: slide-in 0.2s ease-out;
  --animate-fade-in: fade-in 0.2s ease-out;

  @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:.4} }
  @keyframes slide-in { from{transform:translateX(-100%);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes fade-in { from{opacity:0} to{opacity:1} }
}

@layer base {
  :root {
    --radius: 1rem;
    --background: 222 18% 92%;
    --foreground: 222 47% 11%;
    --card: 0 0% 100%;
    --card-foreground: 222 47% 11%;
    --popover: 0 0% 100%;
    --popover-foreground: 222 47% 11%;
    --primary: 221 83% 53%;
    --primary-foreground: 210 40% 98%;
    --secondary: 222 47% 11%;
    --secondary-foreground: 0 0% 100%;
    --muted: 220 16% 95%;
    --muted-foreground: 220 9% 46%;
    --accent: 220 16% 95%;
    --accent-foreground: 222 47% 11%;
    --lime: 74 85% 55%;
    --lime-foreground: 222 47% 11%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 210 40% 98%;
    --border: 220 16% 90%;
    --input: 220 16% 90%;
    --ring: 221 83% 53%;
  }

  .dark {
    --background: 222 47% 7%;
    --foreground: 210 40% 98%;
    --card: 222 40% 11%;
    --card-foreground: 210 40% 98%;
    --popover: 222 40% 11%;
    --popover-foreground: 210 40% 98%;
    --primary: 217 91% 60%;
    --primary-foreground: 222 47% 11%;
    --secondary: 217 33% 18%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217 33% 16%;
    --muted-foreground: 215 20% 65%;
    --accent: 217 33% 18%;
    --accent-foreground: 210 40% 98%;
    --lime: 74 80% 58%;
    --lime-foreground: 222 47% 11%;
    --destructive: 0 63% 45%;
    --destructive-foreground: 210 40% 98%;
    --border: 217 33% 20%;
    --input: 217 33% 20%;
    --ring: 224 76% 60%;
  }
}

@layer base {
  * { border-color: hsl(var(--border)); }
  body {
    background-color: hsl(var(--background));
    color: hsl(var(--foreground));
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
}
```
**Verifikasi**: `npm run dev` jalan; background app jadi abu-lavender. (Komponen lama mungkin tampak beda, itu wajar.)

## T5 — Perbarui `tailwind.config.js` (shadow + radius baru)
Ganti blok `boxShadow` & tambah `borderRadius` di **`tailwind.config.js`** `theme.extend` menjadi:
```js
boxShadow: {
  'card': '0 1px 2px 0 rgb(16 24 40 / 0.04), 0 4px 16px -4px rgb(16 24 40 / 0.06)',
  'card-hover': '0 2px 4px 0 rgb(16 24 40 / 0.05), 0 8px 28px -6px rgb(16 24 40 / 0.10)',
  'floating': '0 8px 40px -8px rgb(16 24 40 / 0.12)',
  'sidebar': '0 8px 40px -8px rgb(16 24 40 / 0.08)',
  'header': '0 1px 2px 0 rgb(16 24 40 / 0.04)',
},
```
**Verifikasi**: `npm run build` lulus.

## T6 — TABEL MAPPING API lama → shadcn (REFERENSI, dipakai di T8–T16)
Setelah komponen shadcn ditambah (T7), call-site lama harus diubah sesuai tabel ini:

| Lama (custom) | Baru (shadcn) | Catatan |
|---|---|---|
| `<Button variant="primary">` | `<Button>` (default) | `default` = primary |
| `<Button variant="secondary">` | `<Button variant="outline">` | |
| `<Button variant="ghost">` | `<Button variant="ghost">` | sama |
| `<Button variant="danger">` | `<Button variant="destructive">` | |
| `<Button loading>` | tambah `disabled={loading}` + ikon `Loader2` `animate-spin` manual | shadcn tak punya prop `loading` |
| `<Card padding="sm\|md\|lg">` | `<Card>` + bungkus isi `<CardContent>` | hapus prop `padding`; padding dari `CardContent` |
| `<CardHeader><CardTitle>` | `<CardHeader><CardTitle>` | API mirip, cek import |
| `<Badge variant="success">` | `<Badge variant="success">` | variant custom ditambah di T7b |
| `<Badge variant="warning\|danger\|info\|neutral">` | idem (lihat T7b) | |
| `<Select options={...}/>` | shadcn `Select` (`SelectTrigger/Content/Item`) | bentuk beda — refactor pemakaian |
| `<Input/>`, `<Avatar/>`, `<Pagination/>` | shadcn padanan | sesuaikan props |

Perintah cari call-site:
```bash
grep -rn 'variant="primary"\|variant="secondary"\|variant="danger"\|padding=\|loading' src/features src/components/layout
grep -rn 'from .*components/ui/select\|options=' src/features
```

## T7 — Tambah komponen shadcn (satu blok, non-interaktif)
Jalankan persis (akan menimpa file custom yang namanya bentrok — itu memang tujuannya):
```bash
cd /Users/masjayz/Documents/Projects/absensi-web
npx shadcn@latest add button card badge avatar input label select dropdown-menu dialog alert-dialog sheet tabs table tooltip popover sonner skeleton separator switch checkbox textarea scroll-area command breadcrumb progress --yes --overwrite
```
Jika sebuah komponen gagal, tambah satu per satu. **JANGAN jalankan `init`.**
**Verifikasi**: file-file baru muncul di `src/components/ui/`; `npm run build` kemungkinan ERROR (call-site lama belum dimigrasi) — itu DIHARAPKAN, lanjut ke T7b lalu T8.

## T7b — Tambah variant status ke Badge & dukungan `loading` Button
1. Di **`src/components/ui/badge.tsx`** (hasil shadcn), tambah variant ke `badgeVariants` cva: `success` (`bg-emerald-100 text-emerald-700 border-transparent`), `warning` (`bg-amber-100 text-amber-700`), `danger` (`bg-rose-100 text-rose-700`), `info` (`bg-blue-100 text-blue-700`), `neutral` (`bg-muted text-muted-foreground`), `lime` (`bg-lime text-lime-foreground`).
2. Button shadcn tidak punya `loading`; JANGAN tambah prop. Di call-site, ganti pola `loading` sesuai tabel T6 (ikon `Loader2`).
**Verifikasi**: `npx tsc --noEmit` pada dua file ini tidak menambah error baru.

## T8–T16 — Migrasi call-site PER FITUR (berurutan, satu fitur = satu task, build gate tiap selesai)
Untuk SETIAP task di bawah: buka file fitur, terapkan **TABEL MAPPING (T6)**, perbaiki import (`@/components/ui/...`), lalu `npm run build`. Jika hijau, lanjut task berikutnya.

- **T8** — Shared layout: `src/components/layout/{MainLayout,Sidebar,Header,Breadcrumb}.tsx`
- **T9** — Komponen ui custom yang DIPERTAHANKAN (refactor pakai `cn()` + token, jangan dihapus): `page-header.tsx`, `chart-card.tsx`, `data-table.tsx` (bangun ulang di atas shadcn `table`), `empty-state.tsx`, `loading-spinner.tsx`, `progress-bar.tsx`, `search-input.tsx` (input+icon), `status-dot.tsx`. Hapus file custom yang sudah digantikan shadcn (button/card/badge/avatar/input/select/pagination) HANYA jika sudah tidak diimport.
- **T10** — `src/features/dashboard/**`
- **T11** — `src/features/students/**`
- **T12** — `src/features/teachers/**`
- **T13** — `src/features/classes/**`
- **T14** — `src/features/curriculum/**`
- **T15** — `src/features/attendance/**`
- **T16** — `src/features/reports/**` + `src/features/settings/**`

**Verifikasi tiap T8–T16**: `npm run build` lulus tanpa error TS untuk file yang disentuh.

## T17 — Redesign visual shell (mirip reference) — HANYA layout, logika tetap
1. **MainLayout**: bungkus `<main>` dalam panel putih besar `rounded-2xl bg-card shadow-floating` di atas `bg-background` lavender; beri padding luar.
2. **Sidebar**: ramping/ikon-pill, item aktif `bg-secondary text-secondary-foreground` (gelap) atau aksen `bg-lime`; mobile pakai shadcn `Sheet`.
3. **Header**: nav pill di tengah (rounded-full), search (`Input`/`Command`), bell, avatar + `DropdownMenu`. Sapaan "Hello, {nama}".
4. Ganti SEMUA feedback ad-hoc → `sonner` toast (`<Toaster/>` dipasang di `App.tsx`). Aksi destruktif (ubah status, hapus) → `AlertDialog`.
**Verifikasi**: build lulus; visual tiap rute menyerupai reference (panel rounded mengambang, sidebar ikon, kartu rounded).

## T18 — Redesign Dashboard sesuai reference
- Kartu metrik rounded besar; satu **kartu sorotan gelap** (`bg-secondary text-secondary-foreground`) untuk "Kehadiran Hari Ini".
- Chart Recharts: bar **rounded** (`radius={[12,12,0,0]}`), satu bar di-highlight warna `primary`/`lime` (sisanya lebih pudar).
- Progress "Spending"-style → pakai untuk persentase kehadiran dengan warna `lime`.
- Widget kanan (RFID activity, kelas berikutnya, pengumuman) jadi kartu floating.
**Verifikasi**: build lulus; `/` mirip layout reference.

## T19 — Helper utils (opsional tapi disarankan)
Buat `src/utils/format.ts`: `formatDate`, `formatTime`, `getInitials`, `statusColor`. Ganti pemformatan inline yang berulang. **Verifikasi**: build lulus.

---

## VERIFIKASI AKHIR FASE 1 (wajib semua hijau)
```bash
cd /Users/masjayz/Documents/Projects/absensi-web
npm run build   # tsc && vite build → HARUS lulus tanpa error
npm run lint    # max-warnings 0 → bersih
npm run dev     # buka tiap rute, cek visual + interaksi
```
Checklist manual:
- [ ] Tidak ada sisa `variant="primary"`, `padding=`, prop `loading` di call-site (`grep` kosong).
- [ ] Semua 13 rute render tanpa error console.
- [ ] Dialog/Dropdown/Toast berfungsi & bisa diakses via keyboard (Tab/Esc).
- [ ] Toggle dark mode konsisten.
- [ ] Mobile: sidebar jadi `Sheet` drawer.
- [ ] Background lavender + panel putih rounded mengambang + sidebar ikon + chart bar rounded (mirip reference).

---

# LAMPIRAN A — Analisis Kekurangan (ringkas, untuk konteks)
- UI custom non-shadcn → tak aksesibel, tak konsisten. (Diperbaiki Fase 1.)
- Tak ada Dialog/Dropdown/Toast/Form/validasi. (Ditambah Fase 1.)
- TanStack Query disebut README tapi tak dipakai; `src/utils` kosong; tak ada test/error boundary.
- Domain: `Student.class` hanya string (tak ada tahun ajaran/relasi); tak ada absensi guru, tak ada jurnal KBM per sesi, tak ada jadwal, tak ada konsep pegawai umum, izin/approval, portal wali.

# LAMPIRAN B — Roadmap Fitur Ekosistem (BLUEPRINT, fase berikut — JANGAN dikerjakan sekarang)
Tahun ajaran & semester aktif global → kelas per-tahun-ajaran + enrollment (history) → master siswa/pegawai(superset guru)/wali → mapel + penugasan mengajar + jadwal → **3 jenis absensi**: (1) siswa harian RFID, (2) guru/pegawai datang-pulang, (3) **jurnal KBM per sesi** (guru masuk kelas + daftar hadir per sesi) → izin/cuti + approval → rekap & export PDF/Excel per periode → notifikasi wali + portal → admin perangkat RFID + RBAC + audit log.

# LAMPIRAN C — Arsitektur Backend PHP Native (BLUEPRINT, fase berikut — JANGAN dikerjakan sekarang)
- PHP 8.2+, `strict_types`, PSR-12, **PSR-4 (Composer)**. Layered: Router→Controller→Service→Repository→Entity/DTO. **PDO + prepared statements**. Front controller `public/index.php`. JSON REST + **JWT** + **RBAC** middleware. `.env` (phpdotenv). Migrations SQL bernomor + seeder. Monolog. Rate-limit endpoint RFID.
- Struktur: `backend/{public,src/{Core,Middleware,Controllers,Services,Repositories,Entities,Support},config,database/{migrations,seeders},tests}` + `composer.json` + `.env.example`.
- Tabel inti MySQL: `academic_years, employees, students, guardians, student_guardians, classrooms, enrollments, subjects, teaching_assignments, timetable, rfid_devices, rfid_cards, student_attendance, employee_attendance, class_sessions, session_attendance, leave_requests, users, roles, permissions, audit_logs, settings, notifications`.
- Boundary frontend: hanya `src/services/*` diganti mock→HTTP; bentuk paginasi `{data,total,page,pageSize,totalPages}` dipertahankan. Endpoint kunci termasuk `POST /api/attendance/rfid {rfid_uid,device_id,timestamp}`, `POST /api/class-sessions` + `/:id/attendance` (jurnal KBM), `POST /api/leave-requests` + approve.

---

## Catatan untuk operator (Anda)
- File ini sudah dipecah jadi task atomik dengan perintah persis + gerbang build — cocok untuk DeepSeek. **Risiko tersisa untuk model murah**: T7 (overwrite) + T8–T16 (migrasi call-site) butuh ketelitian; jika DeepSeek tersangkut di satu fitur, jalankan ulang task itu saja, atau serahkan fitur tersebut ke model lebih kuat.
- Bagian Backend (Lampiran C) & Fitur (Lampiran B) sengaja TIDAK dipecah jadi task eksekusi karena keputusan: blueprint dulu.


## yang sudah dikerjakan
Tentu, ini adalah ringkasan komprehensif dari semua yang telah dikerjakan. Saya telah mengorganisirnya agar Claude (session baru) bisa langsung melanjutkan tanpa harus menganalisis ulang dari awal.
📑 Laporan Progress Proyek: Smart School Information System (absensi-web)
🛠️ 1. Migrasi Infrastruktur UI (Fase 1 - Selesai)
Saya telah mengeksekusi seluruh plan.md (T1-T19) untuk mengubah basis UI dari custom menjadi shadcn UI.
- Dependencies: Instalasi clsx, tailwind-merge, class-variance-authority, dan tw-animate-css.
- Utilitas: Pembuatan src/lib/utils.ts dengan fungsi cn() untuk penggabungan class Tailwind.
- Konfigurasi: Pembaruan components.json (style: new-york) dan tailwind.config.js (custom shadows & radius).
- Design Tokens: Penulisan ulang src/index.css menggunakan Tailwind v4 @theme inline dengan palet warna lavender background, white card panel, dan aksen warna Lime.
- Komponen: Instalasi 25 komponen shadcn (Button, Card, Badge, Avatar, Input, Select, Dialog, Sheet, dll) dan penambahan variant status kustom pada Badge (success, warning, danger, info, neutral, lime).
- Migrasi Call-site: Semua file di src/components/layout dan src/features/* telah dimigrasi dari API komponen lama ke API shadcn.
- Redesign Visual: 
- Shell: MainLayout kini menggunakan panel putih rounded mengambang (shadow-floating).
- Sidebar: Navigasi menggunakan style pill dengan warna bg-secondary untuk item aktif.
- Header: Penambahan search bar, avatar dropdown, dan notifikasi sonner toast.
- Dashboard: Layout 2-kolom, kartu highlight gelap untuk "Kehadiran Hari Ini", dan Bar Chart rounded dengan highlight warna lime.
- Helper: Pembuatan src/utils/format.ts untuk format tanggal, waktu, inisial, dan warna status.
Hasil Akhir Fase 1: npm run build lulus dengan 0 error.
✨ 2. Peningkatan UX & Interaktivitas (Sedang Berjalan)
Setelah migrasi, saya mulai melakukan peningkatan kualitas UI/UX sesuai permintaan Anda:
- Animasi (Framer Motion):
- Instalasi framer-motion.
- Pembuatan src/utils/animations.ts yang berisi variant animasi reusable (fadeIn, slideUp, slideInRight, staggerContainer, scaleIn, cardHover).
- Implementasi Page Transitions pada MainLayout menggunakan fadeIn sehingga perpindahan halaman terasa halus.
- Konsistensi Navigasi:
- Memperbaiki StudentTable agar menggunakan row-click untuk navigasi ke detail, konsisten dengan halaman Teachers dan Classes (menghapus tombol "View" yang redundan).
- Infrastruktur CRUD (Mock):
- API Layer: Menambahkan fungsi apiCreate, apiUpdate, dan apiDelete untuk Students, Teachers, dan Classes di src/services/api.ts.
- Service Layer: Menambahkan wrapper fungsi CRUD di studentService.ts, teacherService.ts, dan classService.ts.
- Reusable Modals: Pembuatan komponen modal generik:
- FormDialog.tsx: Untuk form tambah/edit.
- ConfirmDialog.tsx: Untuk konfirmasi hapus (destructive action).
- EmptyState.tsx: Untuk tampilan saat data kosong.
- SkeletonLoader.tsx: Untuk loading state tabel/kartu.
- Implementasi CRUD Fitur:
- Students: Selesai (Add/Edit/Delete via modal).
- Teachers: Selesai (Add/Edit/Delete via modal).
- Classes: Selesai (Add/Edit/Delete via modal).
Status Build Saat Ini: npm run build tetap 0 error.
🚀 3. Sisa Pekerjaan (To-Do untuk Claude Selanjutnya)
Berikut adalah daftar pekerjaan yang belum selesai dan bisa dilanjutkan oleh Claude:
1. Selesaikan CRUD Sisa:
- Implementasi Add/Edit/Delete modal untuk fitur Curriculum.
- Implementasi CRUD sederhana (atau update state) untuk Attendance dan Reports/Settings.
2. Implementasi State UX:
- Pasang EmptyState di semua halaman list jika data kosong.
- Pasang SkeletonLoader saat proses loading di semua halaman untuk menghindari layout shift.
3. Polishing Animasi & Interaksi:
- Tambahkan cardHover dari animations.ts ke semua kartu di Dashboard dan List.
- Tambahkan stagger animation pada daftar tabel/list agar muncul satu per satu secara halus.
- Tambahkan micro-interactions pada button (scale down saat diklik).
4. Final QA:
- Verifikasi akhir seluruh alur CRUD.
- Cek responsivitas di ukuran layar berbeda (Mobile, Tablet, Desktop).
- Pastikan semua aksi destruktif menggunakan ConfirmDialog.
Saran untuk Claude berikutnya: 
"Lanjutkan dari Batch 5: Implementasi Empty States & Skeleton Loader, lalu lanjutkan ke polish animasi menggunakan framer-motion yang sudah ada di src/utils/animations.ts."

## session 
opencode -s ses_1788533dcffeZdEszY4gaWSNcJ