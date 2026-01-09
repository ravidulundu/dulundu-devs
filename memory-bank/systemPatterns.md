# System Patterns: Dulundu.dev Portfolio

## Mimari Kararlar

### 1. Atomic Design Pattern

**Karar:** Component yapısı atoms → molecules → organisms şeklinde

**Neden:**

- Yeniden kullanılabilirlik
- Tutarlı tasarım sistemi
- Kolay test edilebilirlik
- CLAUDE.md kurallarıyla uyumlu (küçük dosyalar)

```
atoms/      → Button, Badge, Text, Icon (tek işlev)
molecules/  → Card, NavItem, SkillPill (atom kombinasyonları)
organisms/  → Header, Footer, ProjectGrid (tam bölümler)
sections/   → Hero, About, Skills (sayfa bölümleri)
```

---

### 2. Data-Driven Content

**Karar:** Proje ve deneyim verileri JSON dosyalarında

**Neden:**

- Backend gerektirmez
- Kolay güncelleme
- Type-safe (Zod ile validate)
- i18n ile uyumlu

```typescript
// lib/data/projects.ts
export const projects: Project[] = [...]

// shared/types/project.ts
export interface Project {
  id: string;
  slug: string;
  title: Record<'tr' | 'en' | 'pt-br', string>;
  description: Record<'tr' | 'en' | 'pt-br', string>;
  // ...
}
```

---

### 3. Route-Based Language

**Karar:** URL'de dil kodu (/en/projects, /tr/projeler)

**Neden:**

- SEO dostu (her dil için ayrı URL)
- Paylaşılabilir linkler
- Browser detector ile fallback

```
/              → Redirect to detected language
/en            → English home
/tr            → Turkish home
/pt-br         → Portuguese home
/en/projects/x → English project detail
```

---

### 4. Animation Strategy

**Karar:** Framer Motion + CSS transitions hibrit

**Neden:**

- Framer Motion: Karmaşık animasyonlar (reveal, stagger)
- CSS: Basit hover/focus states (performans)
- Reduced motion respect

```typescript
// Scroll reveal pattern
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
```

---

### 5. Responsive Design

**Karar:** Mobile-first, 3 breakpoint

**Neden:**

- Mobil kullanım öncelikli
- Tailwind varsayılan breakpoints yeterli

```
sm (640px)   → Tablet portrait
md (768px)   → Tablet landscape
lg (1024px)  → Desktop
```

---

## Design Tokens

### Spacing Scale

```
4  → 1rem  (paragraf arası)
8  → 2rem  (bölüm içi)
16 → 4rem  (bölümler arası)
24 → 6rem  (sayfa padding top/bottom)
```

### Typography Scale

```
text-sm    → 0.875rem  (caption)
text-base  → 1rem      (body)
text-lg    → 1.125rem  (lead)
text-xl    → 1.25rem   (h4)
text-2xl   → 1.5rem    (h3)
text-3xl   → 1.875rem  (h2)
text-4xl   → 2.25rem   (h1 mobile)
text-5xl   → 3rem      (h1 desktop)
text-6xl   → 3.75rem   (hero)
```

---

## Component Patterns

### Props Interface

```typescript
// Her component için explicit props
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
}
```

### Composition Over Configuration

```typescript
// DOĞRU
<Card>
  <Card.Image src="..." />
  <Card.Body>
    <Card.Title>...</Card.Title>
  </Card.Body>
</Card>

// YANLIŞ
<Card
  image="..."
  title="..."
  body="..."
/>
```
