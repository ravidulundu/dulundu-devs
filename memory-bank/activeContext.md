# Active Context: Dulundu.dev Portfolio

## Şu Anki Odak

**Faz 1: Temel Altyapı**

- [ ] Memory Bank oluşturuldu ✅
- [ ] Bağımlılıklar kurulacak (framer-motion, react-router-dom, i18next)
- [ ] i18n yapısı kurulacak
- [ ] Routing yapısı kurulacak
- [ ] Base layout oluşturulacak

---

## Son Değişiklikler

| Tarih      | Değişiklik                      |
| ---------- | ------------------------------- |
| 2026-01-09 | Memory Bank oluşturuldu         |
| 2026-01-09 | Proje gereksinimleri belirlendi |

---

## Sonraki Adımlar

1. **Bağımlılıkları Kur**
   - framer-motion
   - react-router-dom
   - i18next + react-i18next

2. **i18n Yapısını Kur**
   - Çeviri dosyaları (tr, en, pt-br)
   - LanguageProvider

3. **Routing Yapısını Kur**
   - Route tanımları
   - Layout wrapper

4. **Atom Components**
   - Button
   - Badge
   - Text
   - Container

5. **İlk Section: Hero**
   - Tasarım
   - Animasyonlar
   - Responsive

---

## Aktif Kararlar

### Çeviri Dosya Yapısı

```
lib/i18n/
├── config.ts
└── locales/
    ├── tr/
    │   ├── common.json
    │   ├── hero.json
    │   └── projects.json
    ├── en/
    │   └── ...
    └── pt-br/
        └── ...
```

### Proje Veri Yapısı

Projeler `lib/data/projects.ts` içinde tutulacak, çeviriler i18n dosyalarında.

---

## Öğrenilen Dersler

_Henüz proje başlamadı. Dersler buraya eklenecek._

---

## Aktif Engelleyiciler

Yok.
