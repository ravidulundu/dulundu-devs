# Tech Context: Dulundu.dev Portfolio

## Mevcut Tech Stack

| Kategori   | Teknoloji   | Versiyon |
| ---------- | ----------- | -------- |
| Runtime    | Bun         | latest   |
| Framework  | React       | 19.0.0   |
| Build Tool | Vite        | 6.0.0    |
| Language   | TypeScript  | 5.7.0    |
| Styling    | TailwindCSS | 3.4.0    |
| Testing    | Vitest      | 2.0.0    |
| Linting    | ESLint      | 9.17.0   |
| Formatting | Prettier    | 3.0.0    |

---

## Eklenecek Bağımlılıklar

### Animasyon

```bash
bun add framer-motion
```

### Routing (Proje Detay Sayfaları)

```bash
bun add react-router-dom
```

### Internationalization (i18n)

```bash
bun add i18next react-i18next i18next-browser-languagedetector
```

### Icons

```bash
# Zaten var: lucide-react
```

---

## Dosya Yapısı (Hedef)

```
src/
├── client/
│   ├── components/
│   │   ├── atoms/           # Button, Badge, Icon, Text
│   │   ├── molecules/       # Card, NavLink, SkillPill
│   │   └── organisms/       # Header, Footer, ProjectGrid
│   ├── sections/            # Hero, About, Skills, Projects, Experience, Contact
│   ├── pages/               # Home, ProjectDetail, NotFound
│   ├── layouts/             # MainLayout
│   └── hooks/               # useLanguage, useScrollSpy
├── lib/
│   ├── i18n/                # Çeviri config ve dosyaları
│   ├── data/                # projects.json, experience.json
│   └── utils.ts
└── shared/
    └── types/               # Project, Experience, Skill types
```

---

## Tailwind Tema (Mevcut)

```typescript
colors: {
  primary: '#8B5CF6',    // Mor - ana renk
  surface: '#030712',    // Koyu arkaplan
  elevated: '#111827',   // Kartlar, modallar
  success: '#10B981',    // Yeşil
  warning: '#F59E0B',    // Sarı
  error: '#EF4444',      // Kırmızı
}

fontFamily: {
  sans: ['Inter', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace'],
}
```

---

## Kod Kuralları (CLAUDE.md'den)

- `any` YASAK → `unknown` + type guard
- Max 300 satır/dosya
- Max 100 satır/fonksiyon
- Max 3 nesting seviyesi
- `console.log` YASAK → `logger.ts` kullan
- Conventional commits

---

## Deployment (Önerilen)

1. **Vercel** - En kolay, Vite ile mükemmel uyum
2. **Netlify** - Form handling dahil
3. **Cloudflare Pages** - En hızlı

---

## Environment Variables

```env
# İletişim formu için (opsiyonel)
VITE_FORMSPREE_ID=xxxx
VITE_EMAIL=contact@dulundu.dev
```
