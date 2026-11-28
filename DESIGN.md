# Design System — HAS Agung Sentosa (Klinik Tumbuh Kembang Anak)

<!-- impeccable:design-tokens 1 -->

## Visual World

Diturunkan dari observasi interior autentik Klinik HAS Agung Sentosa (`GAMBAR/`): nuansa dinding *Sage Green* yang sejuk dan menenangkan, aksen kayu *Warm Oak*, latar belakang *Soft Cream*, serta sentuhan hangat *Warm Terracotta* yang ramah anak. Menghadirkan atmosfer klinik anak modern yang menentramkan kecemasan orang tua sekaligus menyenangkan bagi anak.

## Color Tokens

```css
:root {
  /* Primary Sage Green — Brand & Healing Atmosphere */
  --color-primary: #5F806B;
  --color-primary-dark: #466351;
  --color-primary-light: #7E9E8A;
  --color-primary-surface: #F0F5F2;
  --color-primary-15: rgba(95, 128, 107, 0.15);
  --color-primary-25: rgba(95, 128, 107, 0.25);

  /* Warm Oak / Wood Accent — Natural & Welcoming */
  --color-wood: #C89D6C;
  --color-wood-dark: #A57947;
  --color-wood-light: #DFC09A;
  --color-wood-surface: #FAF4ED;

  /* Neutral Surface & Backgrounds — Soft, Eye-Friendly */
  --color-bg-base: #FAF7F2;
  --color-bg-surface: #FFFFFF;
  --color-bg-muted: #F3EFE8;
  --color-border: #E5DFC0;
  --color-border-subtle: #EBE5DC;

  /* Text & Contrast — High Legibility (WCAG AA Compliant) */
  --color-text-main: #243329;
  --color-text-muted: #5C6E63;
  --color-text-light: #83958B;
  --color-text-inverse: #FFFFFF;

  /* Warm Child Accents — Friendly & Cheerful */
  --color-terracotta: #E07A5F;
  --color-terracotta-dark: #C65E43;
  --color-terracotta-surface: #FDF1ED;
  --color-amber: #E9C46A;
  --color-amber-surface: #FEF9EB;
  --color-success: #438A5E;
  --color-info: #4A8DB7;

  /* Elevation Shadows */
  --shadow-sm: 0 2px 6px rgba(45, 60, 50, 0.05);
  --shadow-md: 0 8px 24px rgba(45, 60, 50, 0.08);
  --shadow-lg: 0 16px 40px rgba(45, 60, 50, 0.12);
  --shadow-card-hover: 0 14px 32px rgba(95, 128, 107, 0.16);

  /* Border Radius */
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-pill: 9999px;

  /* Typography */
  --font-heading: 'League Spartan', 'Plus Jakarta Sans', sans-serif;
  --font-body: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

## Typography Hierarchy

- **Hero Title (H1):** `clamp(2.4rem, 4.5vw, 4.2rem)`, weight 700, line-height 1.15, letter-spacing -0.02em.
- **Section Title (H2):** `clamp(2rem, 3.2vw, 3rem)`, weight 700, line-height 1.25.
- **Card Title / Subheading (H3):** `1.8rem` - `2.2rem`, weight 600, line-height 1.35.
- **Item Title (H4):** `1.5rem` - `1.7rem`, weight 600.
- **Body Regular:** `1.5rem` (15px), weight 400, line-height 1.65, tracking normal.
- **Caption / Meta:** `1.3rem` (13px), weight 500, line-height 1.5.

## UI Patterns

1. **Button System:**
   - *Primary CTA:* Sage green solid with subtle shadow, hover lifting with `--color-primary-dark`.
   - *Secondary / Accent CTA:* Warm Wood or Terracotta with white text.
   - *Outline Button:* Sage green border, transparent bg, hover filled with light tint.
   - *Touch Targets:* Minimum 44px height for mobile ergonomics.
2. **Card Pattern:**
   - Rounded corners (`16px`), soft off-white or white surface, 1px border `--color-border-subtle`, soft elevation shadow.
   - Hover state: subtle translateY(-4px) and soft brand tint shadow.
3. **Multi-Step Form (Registrasi Antrian):**
   - Clean horizontal progress bar with numbered circles and step labels.
   - Distinct selectable cards for Doctor vs Psychologist.
   - Practitioner selector with photo thumbnail, specialization, and focus tags.
   - Real-time quota badges with color states (e.g. `Tersisa 4 kuota` in sage green).
   - Instant booking voucher summary card with booking code badge (`HAS-YYMMDD-XXX`) and printable/save view.
4. **Live Queue Board (Cek Antrian):**
   - Clean search card with Booking Code & WhatsApp verification.
   - Live status card with pulsating beacon for "Sedang Dilayani", current number vs user's number, and queue status tracker.
5. **Interactive Gallery:**
   - Filter pills: *Semua*, *Resepsionis*, *Ruang Dokter*, *Ruang Psikolog*, *Terapi Okupasi*, *Terapi Wicara*.
   - Responsive masonry/grid with caption overlay and Lightbox Modal with zoom and close controls.
