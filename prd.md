# Product Requirements Document: Brutalist Agency Dashboard

## 1. Ringkasan Produk

Brutalist Agency Dashboard adalah dashboard internal untuk agency social media content production. Produk ini membantu tim mengelola project client, membuat dan melacak task produksi konten, menggunakan agent untuk merapikan ide konten menjadi brief task, serta membuat notulensi otomatis dari task yang sudah selesai.

Positioning produk:

> Brutalist content production dashboard for social media agencies.

Produk ini tidak hanya menjadi task manager umum, tetapi menjadi operating system ringan untuk alur produksi konten social media: dari ide, brief, produksi, review, sampai recap/notulensi.

## 2. Latar Belakang

Agency social media biasanya mengelola banyak client, banyak format konten, banyak approval, dan banyak revisi. Jika workflow hanya memakai chat, spreadsheet, atau task board generic, konteks produksi sering tersebar.

Masalah utama yang ingin diselesaikan:

- Ide konten sering belum terdefinisi menjadi brief produksi yang jelas.
- Task produksi konten perlu konteks khusus seperti platform, format, hook, angle, caption, asset, dan approval.
- Tim butuh visibilitas status pekerjaan per project/client.
- Notulensi atau recap mingguan masih dibuat manual dari task yang selesai.
- Client update dan internal recap sering memakan waktu administratif.

## 3. Tujuan Produk

- Membantu agency mengelola project social media content production secara terstruktur.
- Mempercepat pembuatan task konten dari ide mentah menjadi brief yang bisa dieksekusi.
- Memberikan visibilitas workflow produksi konten dari awal sampai selesai.
- Mengotomatisasi notulensi/recap berdasarkan task yang sudah `Finished`.
- Membangun pengalaman dashboard dengan identitas visual brutalism yang tegas, cepat dibaca, dan cocok sebagai production command center.

## 4. Target Pengguna

### Primary Users

- Founder atau owner agency
- Project manager
- Social media strategist
- Content planner

### Secondary Users

- Copywriter
- Designer
- Video editor
- Account executive
- Client-facing manager

## 5. Persona

### Project Manager Agency

Butuh melihat semua pekerjaan client dalam satu tempat, mengetahui task yang overdue, task yang masuk review, dan task yang selesai untuk dilaporkan ke client.

### Content Strategist

Butuh mengubah ide konten menjadi brief yang jelas: hook, angle, format, caption direction, dan visual direction.

### Production Team Member

Butuh tahu apa yang harus dikerjakan, deadline, asset yang diperlukan, catatan revisi, dan status approval.

## 6. Scope MVP

MVP harus fokus pada satu alur utama: mengelola project client, membuat task produksi konten dengan bantuan agent, menggerakkan task sampai selesai, lalu membuat notulensi otomatis dari task finished.

### Fitur MVP

#### 6.1 Project Management

User dapat membuat dan mengelola project.

Field minimal project:

- Project name
- Client/brand name
- Description
- Platform target
- Content pillars
- Team members
- Start date
- Status: `Active`, `Paused`, `Completed`

#### 6.2 Content Production Task Management

User dapat membuat, melihat, mengedit, dan memindahkan task produksi konten berdasarkan project.

Field minimal task:

- Task title
- Project
- Content type: `Carousel`, `Reels/TikTok`, `Static Post`, `Story`, `Caption`, `Script`, `Thumbnail`, `Other`
- Platform: `Instagram`, `TikTok`, `LinkedIn`, `YouTube Shorts`, `Other`
- Content pillar
- Hook
- Angle
- Brief
- Visual direction
- Caption draft
- Assignee
- Due date
- Status
- Asset link
- Revision notes

Status MVP:

- `Idea`
- `Briefed`
- `In Production`
- `Internal Review`
- `Client Review`
- `Revision`
- `Scheduled`
- `Finished`

#### 6.3 Brutalist Project Board

User dapat melihat task dalam board per project.

Minimum view:

- Kanban board berdasarkan status task
- Filter by project
- Filter by assignee
- Filter by content type
- Highlight overdue task
- Highlight task in review

#### 6.4 Agent-Assisted Task Brief Builder

User dapat memasukkan ide mentah konten, lalu agent membantu menghasilkan draft task brief.

Input minimal:

- Project
- Raw idea/topic
- Platform
- Content type
- Optional instruction: tone, target audience, objective

Output agent:

- Suggested task title
- Hook
- Angle
- Brief
- Visual direction
- Caption draft
- CTA
- Suggested production checklist

User harus bisa menerima hasil agent dan menyimpannya sebagai task.

#### 6.5 Automated Notulensi from Finished Tasks

User dapat membuat notulensi otomatis berdasarkan task yang sudah `Finished`.

Filter notulensi:

- Project
- Date range
- Optional: assignee

Isi notulensi MVP:

- Summary pekerjaan selesai
- List task finished
- Content type breakdown
- PIC/assignee
- Asset/final output link
- Revision notes penting
- Pending/follow-up task dari project yang belum finished
- Next actions

Notulensi dapat disimpan sebagai record di dashboard.

#### 6.6 Command Dashboard

Halaman utama menampilkan ringkasan produksi.

Widget MVP:

- Active projects
- Task due today
- Overdue tasks
- Task in client review
- Finished tasks this week
- Recent generated notulensi
- Quick create task with agent

## 7. Non-MVP

Fitur berikut tidak wajib untuk versi pertama:

- Role-based permission detail
- Client portal
- Real-time collaborative editing
- Calendar publishing integration
- Auto-posting ke social media
- Analytics performa konten setelah publish
- Invoice atau finance management
- Advanced AI campaign planner
- Multi-workspace
- Mobile app native
- Approval via email/WhatsApp

## 8. Workflow MVP

### 8.1 Workflow: Setup Project

1. User membuka halaman Projects.
2. User klik `New Project`.
3. User mengisi nama project, client/brand, platform, content pillars, team members, dan tanggal mulai.
4. User menyimpan project.
5. Project muncul di daftar project dan dapat dipilih pada dashboard/board.

Success criteria:

- Project baru tersimpan.
- Project dapat digunakan saat membuat task.
- Project muncul pada filter board dan dashboard.

### 8.2 Workflow: Membuat Task Manual

1. User membuka project board.
2. User klik `New Task`.
3. User memilih content type dan platform.
4. User mengisi title, pillar, hook, brief, due date, assignee, dan status awal.
5. User menyimpan task.
6. Task muncul di kolom status yang sesuai.

Success criteria:

- Task terhubung ke project.
- Task memiliki status awal.
- Task dapat dipindahkan antar status.

### 8.3 Workflow: Membuat Task dengan Agent

1. User membuka `AI Brief Builder` atau quick create dari dashboard.
2. User memilih project.
3. User memasukkan ide mentah, misalnya: `konten edukasi tentang personal branding untuk founder`.
4. User memilih platform dan content type.
5. User klik `Generate Brief`.
6. Agent menghasilkan title, hook, angle, brief, visual direction, caption draft, CTA, dan checklist produksi.
7. User dapat mengedit hasil agent.
8. User klik `Save as Task`.
9. Task masuk ke project board dengan status `Briefed`.

Success criteria:

- Agent menghasilkan draft yang relevan dengan project.
- User dapat mengedit output sebelum menyimpan.
- Task tersimpan dengan field brief yang terisi.

### 8.4 Workflow: Production Board

1. User membuka project board.
2. User melihat task berdasarkan status.
3. User memindahkan task dari `Briefed` ke `In Production`.
4. Setelah produksi selesai, user memindahkan task ke `Internal Review`.
5. Jika perlu approval client, task dipindahkan ke `Client Review`.
6. Jika ada revisi, task dipindahkan ke `Revision` dan revision notes diisi.
7. Jika sudah final/scheduled, task dipindahkan ke `Scheduled`.
8. Jika pekerjaan selesai, task dipindahkan ke `Finished`.

Success criteria:

- Perubahan status task tercatat.
- Task finished dapat digunakan sebagai sumber notulensi.
- Task overdue terlihat jelas di board.

### 8.5 Workflow: Generate Notulensi

1. User membuka halaman `Notulensi`.
2. User klik `Generate Notulensi`.
3. User memilih project dan date range.
4. Sistem mengambil task dengan status `Finished` pada periode tersebut.
5. Sistem juga mengambil task terkait yang belum selesai sebagai pending/follow-up.
6. Sistem membuat draft notulensi otomatis.
7. User dapat mengedit notulensi.
8. User menyimpan notulensi.

Success criteria:

- Notulensi hanya menggunakan task finished dalam date range sebagai sumber utama.
- Pending/follow-up diambil dari task project yang belum finished.
- Notulensi dapat disimpan dan dibuka kembali.

### 8.6 Workflow: Weekly Agency Recap

1. Project manager membuka dashboard setiap akhir minggu.
2. Project manager melihat jumlah task finished minggu ini.
3. Project manager generate notulensi per project.
4. Project manager melakukan edit minor.
5. Project manager menggunakan notulensi sebagai bahan update internal atau client.

Success criteria:

- Waktu membuat recap berkurang signifikan.
- Recap berisi pekerjaan selesai, kendala, dan next action.

## 9. Data Model Awal

### Project

- `id`
- `name`
- `clientName`
- `description`
- `platforms`
- `contentPillars`
- `teamMemberIds`
- `startDate`
- `status`
- `createdAt`
- `updatedAt`

### Task

- `id`
- `projectId`
- `title`
- `contentType`
- `platform`
- `contentPillar`
- `hook`
- `angle`
- `brief`
- `visualDirection`
- `captionDraft`
- `cta`
- `assigneeId`
- `dueDate`
- `status`
- `assetLink`
- `revisionNotes`
- `createdBy`
- `createdVia`: `Manual` atau `Agent`
- `createdAt`
- `updatedAt`
- `finishedAt`

### Notulensi

- `id`
- `projectId`
- `title`
- `dateRangeStart`
- `dateRangeEnd`
- `summary`
- `finishedTaskIds`
- `pendingTaskIds`
- `content`
- `createdBy`
- `createdAt`
- `updatedAt`

### Team Member

- `id`
- `name`
- `role`
- `email`
- `avatarUrl`

## 10. UX dan Visual Direction

### Brutalist Dashboard Principles

- Grid tegas dan padat.
- Border hitam tebal.
- Typography besar untuk angka/status penting.
- Warna kontras untuk status.
- Minim dekorasi, fokus pada data dan aksi.
- Komponen terasa seperti production board atau editorial war room.

### Suggested Color System

- Background: off-white
- Primary text/border: black
- Accent warning: yellow
- Accent danger/overdue: red
- Accent info/review: electric blue
- Accent done: green

### Key UI Components

- Command dashboard
- Project selector
- Kanban board
- Task detail drawer/modal
- AI brief builder panel
- Notulensi editor
- Status stamp/label
- Overdue marker

## 11. AI Agent Requirements

Agent pada MVP bertugas membantu membuat brief task, bukan mengambil keputusan final.

Agent harus:

- Menggunakan konteks project jika tersedia.
- Menghasilkan output yang bisa diedit user.
- Tidak langsung membuat task tanpa konfirmasi user.
- Menyimpan task dengan metadata `createdVia: Agent`.

Prompt context yang dibutuhkan:

- Project/client name
- Platform
- Content pillar
- Content type
- Raw idea
- Target audience
- Tone of voice
- Objective

## 12. Acceptance Criteria MVP

MVP dianggap selesai jika:

- User dapat membuat project.
- User dapat membuat task manual dalam project.
- User dapat membuat task dengan bantuan agent.
- User dapat melihat task dalam board berdasarkan status.
- User dapat mengubah status task sampai `Finished`.
- User dapat generate notulensi dari task `Finished`.
- User dapat menyimpan dan membuka notulensi.
- Dashboard utama menampilkan ringkasan project dan task.
- Visual interface sudah membawa karakter brutalism secara konsisten.

## 13. Success Metrics

Metric produk awal:

- Waktu membuat task brief berkurang.
- Waktu membuat weekly recap/notulensi berkurang.
- Persentase task yang memiliki brief lengkap meningkat.
- Project manager lebih cepat melihat bottleneck produksi.
- Jumlah task finished per project per minggu mudah dilacak.

Metric MVP yang bisa diukur:

- Average time to create task manually vs with agent.
- Number of agent-generated tasks accepted by user.
- Number of generated notulensi per week.
- Number of tasks moved to `Finished`.
- Number of overdue tasks per project.

## 14. Risiko dan Mitigasi

### Risiko: Scope terlalu besar

Mitigasi: MVP hanya fokus pada project, task board, agent brief builder, dan notulensi.

### Risiko: Agent menghasilkan brief terlalu generic

Mitigasi: Agent harus menerima konteks project, platform, content pillar, target audience, dan objective.

### Risiko: Workflow terlalu mirip task manager umum

Mitigasi: Field task dan status harus spesifik untuk social media content production.

### Risiko: Notulensi kurang berguna

Mitigasi: Notulensi harus mengambil data finished task, revision notes, asset link, pending task, dan next action.

## 15. Rekomendasi Tahapan Implementasi

### Phase 1: Foundation

- Buat data dummy project, team member, dan task.
- Bangun command dashboard.
- Bangun project board.
- Bangun task create/edit flow.

### Phase 2: Agent Brief Builder

- Bangun UI input ide mentah.
- Buat struktur output agent.
- Simpan hasil agent sebagai task.

### Phase 3: Notulensi

- Buat halaman notulensi.
- Generate notulensi dari task finished.
- Tambahkan editor sederhana dan save notulensi.

### Phase 4: Polish

- Rapikan brutalist visual system.
- Tambahkan filter dan search.
- Tambahkan empty state dan overdue state.
- Validasi workflow end-to-end.

