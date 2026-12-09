# Sitemap Beranda (Home) — KOMPETEN

> Home page structure, top to bottom, following the section order and layout patterns (L1–L8) in `DESIGN.md`.
> Copy is in Bahasa Indonesia and only illustrative. Lime (`--color-accent`) is used once per screen, on the main business action.

---

## Always on screen

- **Navbar (glass pill, DESIGN.md §7.1):** logo · Beranda · Layanan ▾ (Partner, Hire, Mind, Lab) · Cek Kesehatan HR · Tentang · Kontak · "Karier" as a quieter text link · black button **Konsultasi** (opens WhatsApp).
- **Sticky WhatsApp button (§7.18):** bottom right, pre-filled message:
  `[Beranda] Halo KOMPETEN, saya ingin diskusi soal HR bisnis saya.`

---

## Sections

| # | Section (layout) | Label | Content | Main action |
| --- | --- | --- | --- | --- |
| 1 | **Hero** (L1, §7.3) | — | Badge "Dipercaya 50+ perusahaan di Indonesia". Headline: "Rapikan HR Bisnis Anda, *Satu Langkah* Demi Satu Langkah". One-line sub-copy. Phone showing a Mini OHC result, with floating cards "Rencana Prioritas HR" and "Progres Rekrutmen". | Lime **Konsultasi via WhatsApp ↗** + white **Cek Kesehatan HR Gratis ↗** |
| 2 | **Intro + bento** (L2, §7.5–7.6) | `[ Tentang Kompeten ]` | Two-tone statement that tells the problem story (policies out of date, pay set by negotiation, hiring through connections). Bento grid: photo card "50+ perusahaan", "50+ talenta", "30+ proyek", and a dark card inviting the self-check. | Dark card: lime **Mulai Cek ↗** |
| 3 | **Main services** (L3, §7.7) | `[ Layanan Utama ]` | "Satu Partner untuk *Semua Langkah HR*". Accordion list of Partner, Hire, Mind and Lab. Clicking a service swaps the preview in the blue frame on the right. The floating stat card shows a real client result. | Black **Lihat Layanan ↗** (opens the selected service page) |
| 4 | **Mini OHC teaser + coverage** (L4, §7.8) | `[ Cek Kesehatan HR ]` | "Kenali Kesehatan HR Anda / *dalam 10 Menit*". Indonesia dot map with pins on the 5 cities (Jabodetabek, Bandung–Cimahi, Surabaya, Lampung, Wonosobo). Cards: sample questions, "5+ kota", and a consultation schedule. | Black **Mulai Cek Gratis** (lime is already used higher up) |
| 5 | **How it works** (L5, §7.9) | `[ Cara Kerja ]` | "Langkah Sederhana Menuju *HR yang Rapi*", in 3 framed cards: 1) Cek Kesehatan HR, 2) Diskusi & Rekomendasi, 3) Eksekusi Bersama. | None (it explains the process) |
| 6 | **Client logo strip** | — | Logos grouped by industry, greyscale, only with client permission. | None |
| 7 | **Testimonials** (L6, §7.10) | `[ Testimoni ]` | "Cerita Nyata dari *Klien Kami*". Each card has a quote on the left and a portrait against sky on the right. Carousel arrows and logo tabs. | None |
| 8 | **Founders** (L3 variant) | `[ Tim Kami ]` | Florence Lumowa and Sani Pradipto, photographed against sky, with a short bio and previous companies. The belief: "Setiap bisnis layak punya fondasi HR yang kuat." | Text link **Kenali Kami →** (About page) |
| 9 | **Next Lab event** | `[ Kompeten Lab ]` | One event card: poster, topic, speaker, date, price. | White **Daftar Event ↗** |
| 10 | **Footer + closing CTA** (§7.17) | — | "Siap merapikan HR *bisnis Anda?*". Columns: Layanan, Perusahaan, Kontak, social links. Bottom row: © PT Kompeten Satu Negeri, privacy policy, cookie settings, #pilihyangKompeten. | Lime **Konsultasi via WhatsApp ↗** |

---

## Why this order

1. **Recognition (1–2):** owners see their own HR problem first.
2. **Solution (3):** the four services as answers to that problem.
3. **Easy first step (4):** the free Mini OHC lowers the barrier.
4. **Process (5):** how working with KOMPETEN actually goes.
5. **Proof (6–8):** logos, testimonials and founders build trust.
6. **Action (9–10):** the closing call to action, once trust is in place.

Careers isn't a section on Home; it only appears in the navbar, so the business path stays focused.

---

## Mobile

DESIGN.md doesn't set a mobile order. Recommendation: keep the same order, but:

- Hero buttons stack full width (lime first); floating cards are hidden.
- Bento becomes 1 column.
- Cards and step lists become swipe carousels (scroll-snap, card width 85%).
- The map in section 4 shrinks to a thin strip, with the cards stacked below.
- Testimonials: 1 card per view, photo above the quote.
