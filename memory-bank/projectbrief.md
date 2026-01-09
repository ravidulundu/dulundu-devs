# Project Brief: Dulundu.dev Portfolio

## Proje Özeti

Modern, çok dilli (TR/EN/PT-BR) bir kişisel portfolio sitesi. İşverenler ve potansiyel müşteriler için profesyonel bir vitrin.

---

## Hedefler

1. **Profesyonel İmaj** - İşverenler ve müşteriler için güvenilir, modern bir görünüm
2. **Proje Vitrini** - Tüm projelerin detaylı sunumu
3. **Çok Dilli Erişim** - Türkçe, İngilizce ve Portekizce (Brezilya) desteği
4. **Hızlı & SEO Dostu** - Statik site, mükemmel performans

---

## Temel Bölümler

| Bölüm          | Açıklama                                              |
| -------------- | ----------------------------------------------------- |
| **Hero**       | Etkileyici tanıtım, animasyonlu başlık, CTA butonları |
| **About**      | Kısa biyografi, profesyonel hikaye                    |
| **Skills**     | Teknik yetenekler, teknoloji stack                    |
| **Projects**   | Proje kartları, detay sayfalarına link                |
| **Experience** | İş deneyimi timeline                                  |
| **Contact**    | İletişim formu, sosyal medya linkleri                 |

---

## Teknik Gereksinimler

### Frontend Stack

- React 19 + TypeScript
- Vite 6
- TailwindCSS (özel tema)
- Framer Motion (animasyonlar)

### Çok Dil Desteği

- react-i18n veya benzeri
- JSON tabanlı çeviri dosyaları
- URL bazlı dil değişimi (/en, /tr, /pt-br)

### Tasarım

- Dark theme (primary: #8B5CF6 mor, surface: #030712)
- Glassmorphism efektleri
- Terminal/kod temalı öğeler
- Smooth scroll animasyonları
- Micro-interactions (hover, focus states)

### SEO

- Meta tags, Open Graph
- Semantic HTML
- JSON-LD structured data
- Sitemap

---

## Backend Kararı

**Öneri: Statik Site + Formspree/Resend**

Portfolio için backend gerekli DEĞİL. İletişim formu için:

- Formspree (ücretsiz, kolay)
- Resend (email API)
- Netlify Forms (deploy edilirse)

Proje verileri JSON dosyalarında tutulacak.

---

## Kapsam Dışı (Şimdilik)

- Blog sistemi
- Admin paneli
- Veritabanı
- Authentication
