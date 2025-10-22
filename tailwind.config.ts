import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // Pastikan path ini sesuai dengan struktur proyekmu (jika menggunakan `src/`)
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // Jika tidak pakai `src/`, sesuaikan pathnya:
    // "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Mendaftarkan font kustom yang kita impor di layout.tsx
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"], // Font utama untuk teks
        heading: ["var(--font-lexend)", "sans-serif"], // Font untuk judul
      },
      // Mendefinisikan palet warna kustom kita
      colors: {
        'brand-primary': '#4F46E5',   // Indigo-600
        'brand-secondary': '#10B981', // Emerald-500
        'brand-dark': '#111827',     // Gray-900 (untuk teks gelap/latar belakang terang)
        'brand-light': '#F9FAFB',    // Gray-50 (untuk latar belakang utama)
        'brand-muted': '#6B7280',    // Gray-500 (untuk teks sekunder)
      },
      // Kamu bisa menambahkan ekstensi tema lain di sini jika perlu
      // Misalnya, animasi, keyframes, dll.
    },
  },
  plugins: [
    // Tambahkan plugin Tailwind di sini jika kamu membutuhkannya
    // Misalnya: require('@tailwindcss/forms'),
  ],
};
export default config;
