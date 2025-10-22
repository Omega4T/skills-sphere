Ringkasan Aplikasi: SkillSphere Hub

Visi:
Menciptakan sebuah landing page single-page yang elegan dan fungsional untuk mempromosikan serta mengelola pendaftaran workshop atau kelas online. Fokus utama adalah pada pengalaman pengguna yang mulus, desain modern, animasi halus, dan (pada versi ini) simulasi interaksi booking yang user-friendly.

Target Pengguna:
Penyedia layanan (coach, instruktur, konsultan) yang membutuhkan platform booking sederhana namun profesional, dan peserta yang mencari pengalaman pendaftaran yang mudah dan menarik.

Alur Website (User Journey)

Website ini dirancang sebagai pengalaman single-page yang mengalir secara vertikal saat pengguna melakukan scroll:

Sambutan & Kesan Pertama (Hero Section):

Pengguna mendarat dan disambut oleh headline yang kuat, visual menarik (ilustrasi/gambar workshop), dan deskripsi singkat tentang manfaat workshop.

Tombol Call-to-Action (CTA) utama ("Lihat Jadwal" / "Book Your Spot") mengarahkan pengguna untuk scroll ke bawah.

Animasi masuk yang halus (Framer Motion) memberikan kesan pertama yang dinamis.

Pengenalan Lebih Dalam (About/Details Section):

Saat scroll, section ini muncul menjelaskan detail workshop: apa yang akan dipelajari, siapa instrukturnya, dan mengapa workshop ini berharga.

Layout bisa menggunakan dua kolom (teks & gambar) dengan animasi scroll-triggered (AOS atau Framer Motion whileInView).

Inti Fungsionalitas (Booking Section):

Pengguna melihat daftar slot waktu atau tanggal workshop yang tersedia (saat ini menggunakan data dummy).

Slot yang "sudah penuh" akan ditandai secara visual.

Saat slot yang tersedia diklik, formulir booking (Nama, Email) muncul dengan animasi.

Pengguna mengisi form (dengan validasi frontend).

Saat submit, aplikasi menampilkan status loading ("Processing...").

Setelah jeda simulasi (setTimeout), aplikasi menampilkan pesan konfirmasi ("Booking Successful!").

Secara visual, slot yang dipilih mungkin ditandai sebagai "Booked" (akan hilang saat refresh).

(Opsional) Penguatan Kepercayaan (Testimonials/FAQ):

Section tambahan untuk menampilkan testimoni dari peserta sebelumnya atau menjawab pertanyaan umum.

Penutup & Kontak (Footer):

Berisi informasi kontak penyedia workshop, link sosial media, dan hak cipta.

Fitur Utama

UI/UX & Desain:

Desain Modern & Profesional: Menggunakan palet warna yang bersih (Indigo, Emerald, Grays), tipografi modern (Lexend & Inter), dan banyak whitespace.

Animasi Halus (Framer Motion): Animasi scroll-triggered pada setiap section, animasi pada formulir, dan micro-interactions pada tombol untuk pengalaman yang lebih hidup.

Smooth Scrolling (Lenis - akan diimplementasikan): Navigasi vertikal yang terasa sangat mulus dan premium.

Desain Responsif (Tailwind CSS): Tampilan optimal di semua perangkat (desktop, tablet, mobile).

Fungsionalitas (Simulasi Frontend):

Tampilan Jadwal Dinamis: Menampilkan daftar slot workshop dari data dummy.

Formulir Booking Interaktif: Form yang muncul/hilang secara dinamis dengan validasi frontend.

Simulasi Proses Booking: Memberikan feedback visual real-time kepada pengguna (loading, success, error) menggunakan useState dan setTimeout untuk meniru interaksi backend.

Arsitektur "Backend-Ready": Dibangun dengan struktur komponen dan state management yang siap untuk diintegrasikan dengan backend sungguhan (seperti Supabase) di masa depan.

Teknologi yang Digunakan

Framework: Next.js 14 (App Router) / Vite + React (sesuaikan)

Bahasa: TypeScript

Styling: Tailwind CSS

Animasi: Framer Motion

Smooth Scroll: Lenis (direncanakan)

Ikon: React Icons