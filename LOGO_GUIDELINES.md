# TechgroveX Logo Guidelines

**Complete guide for using the TechgroveX logo across all platforms and applications.**

---

## 📋 Overview

The TechgroveX logo system consists of three primary versions designed for different use cases. All versions maintain the core identity: a geometric globe with bright green accents representing technology and global growth.

**Brand Color:** Bright Green #00CC00  
**Primary Font:** Sora (Google Fonts)  
**Style:** Modern, minimalist, professional

---

## 🎨 Logo Versions

### 1. Main Logo (Square Format)
**File:** `techgrovex-logo-main.png`  
**Dimensions:** 1920×1920 pixels  
**Use Cases:** Social media profiles, app icons, square layouts, presentations

**Asset URLs for Web:**
- Original (High Quality): `https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-3q7ZVWWj7Eh3uRezGjEncc.png`
- Compressed (WebP): `https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-RUb4JPoDmkAAZKiDCKG4Ja.webp`

**HTML Usage:**
```html
<!-- High quality version -->
<img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-3q7ZVWWj7Eh3uRezGjEncc.png" alt="TechgroveX Logo" width="200" height="200">

<!-- Optimized WebP version (recommended) -->
<img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-RUb4JPoDmkAAZKiDCKG4Ja.webp" alt="TechgroveX Logo" width="200" height="200">
```

**React Component Usage:**
```jsx
import React from 'react';

export function Logo() {
  return (
    <img 
      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-RUb4JPoDmkAAZKiDCKG4Ja.webp"
      alt="TechgroveX"
      className="w-12 h-12 md:w-16 md:h-16"
    />
  );
}
```

---

### 2. Icon Version (Favicon)
**File:** `techgrovex-logo-icon.png`  
**Dimensions:** 1920×1920 pixels (scales to 16×16, 32×32, 64×64)  
**Use Cases:** Favicon, browser tabs, app icons, small displays

**Asset URLs for Web:**
- Original (High Quality): `https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-kk4qUiaRGqysaNBTc9Miw9.png`
- Compressed (WebP): `https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp`

**HTML Usage (Favicon):**
```html
<!-- In <head> section -->
<link rel="icon" type="image/png" href="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp" sizes="192x192">
<link rel="shortcut icon" href="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp">
```

**React Usage (Vite):**
```jsx
// In client/index.html
<link rel="icon" type="image/webp" href="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp" />
```

---

### 3. Horizontal Logo (Landscape Format)
**File:** `techgrovex-logo-horizontal.png`  
**Dimensions:** 2560×1440 pixels  
**Use Cases:** Website headers, navigation bars, horizontal layouts, banners

**Asset URLs for Web:**
- Original (High Quality): `https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-horizontal-K6pMo93xfMenDox37c8UJZ.png`
- Compressed (WebP): `https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-horizontal-dH9ys3537b2q76Ar9Pa2qd.webp`

**HTML Usage:**
```html
<img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-horizontal-dH9ys3537b2q76Ar9Pa2qd.webp" alt="TechgroveX" class="h-12 md:h-16">
```

**React Component (Navbar):**
```jsx
export function Navbar() {
  return (
    <nav className="bg-dark p-4">
      <img 
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-horizontal-dH9ys3537b2q76Ar9Pa2qd.webp"
        alt="TechgroveX"
        className="h-12 md:h-16"
      />
    </nav>
  );
}
```

---

## 🚀 Implementation for Netlify

### Step 1: Update `client/index.html`

Add favicon links in the `<head>` section:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/webp" href="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TechgroveX — Enterprise Technology Solutions</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### Step 2: Update Navbar Component

In `client/src/components/Navbar.tsx`:

```jsx
import React from 'react';

export function Navbar() {
  return (
    <nav className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp"
            alt="TechgroveX"
            className="w-10 h-10 md:w-12 md:h-12"
          />
          <span className="text-xl font-bold text-foreground">TechgroveX</span>
        </a>
        
        {/* Navigation items */}
        {/* ... rest of navbar */}
      </div>
    </nav>
  );
}
```

### Step 3: Update Footer Component

In `client/src/components/Footer.tsx`:

```jsx
export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-RUb4JPoDmkAAZKiDCKG4Ja.webp"
            alt="TechgroveX"
            className="w-12 h-12"
          />
          <div>
            <h3 className="font-bold text-foreground">TechgroveX</h3>
            <p className="text-sm text-muted-foreground">Enterprise Technology Solutions</p>
          </div>
        </div>
        {/* ... rest of footer */}
      </div>
    </footer>
  );
}
```

### Step 4: Update Home Page Hero

In `client/src/pages/Home.tsx`:

```jsx
export function HomePage() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Logo showcase */}
          <div className="flex-1">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-RUb4JPoDmkAAZKiDCKG4Ja.webp"
              alt="TechgroveX Logo"
              className="w-full max-w-sm mx-auto"
            />
          </div>
          
          {/* Hero text */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              TechgroveX
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Enterprise Technology Solutions
            </p>
            {/* ... CTA buttons */}
          </div>
        </div>
      </div>
    </section>
  );
}
```

### Step 5: Update `netlify.toml`

Ensure your Netlify configuration includes proper environment setup:

```toml
[build]
  command = "npm run build"
  functions = "dist/functions"
  publish = "dist/client"

[build.environment]
  NODE_VERSION = "22.13.0"
  NODE_ENV = "production"
  VITE_APP_TITLE = "TechgroveX — Enterprise Technology Solutions"
  VITE_APP_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp"
```

---

## 🎯 Logo Specifications

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Green | #00CC00 | Logo accents, CTA buttons, highlights |
| Dark Background | #1a1a1a | Dark mode backgrounds |
| White | #FFFFFF | Light mode backgrounds, text |
| Gray | #F5F5F5 | Secondary backgrounds |

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Company Name | Sora | 700 | 24px-48px |
| Tagline | DM Sans | 400 | 14px-18px |
| Body Text | DM Sans | 400 | 14px-16px |

### Spacing

- Minimum clear space around logo: 20px
- Minimum logo size: 64×64 pixels
- Maximum logo size: 2560×1440 pixels (horizontal)

---

## 📱 Responsive Usage

### Mobile (< 768px)
```jsx
<img src="...logo-icon.webp" className="w-8 h-8" alt="TechgroveX" />
```

### Tablet (768px - 1024px)
```jsx
<img src="...logo-icon.webp" className="w-10 h-10" alt="TechgroveX" />
```

### Desktop (> 1024px)
```jsx
<img src="...logo-horizontal.webp" className="h-12" alt="TechgroveX" />
```

---

## ✅ Implementation Checklist for Netlify

- [ ] Update `client/index.html` with favicon links
- [ ] Update Navbar component with logo
- [ ] Update Footer component with logo
- [ ] Update Home page with logo showcase
- [ ] Update `netlify.toml` with logo environment variable
- [ ] Test favicon displays in browser
- [ ] Test logo displays on all pages
- [ ] Test responsive logo sizing
- [ ] Test dark/light mode logo visibility
- [ ] Deploy to Netlify
- [ ] Verify logo appears correctly on live site

---

## 🔗 Quick Copy-Paste URLs

**Use these URLs directly in your code:**

**Icon (Favicon):**
```
https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-icon-BydDCuvCZzwcCBEu8FjXqE.webp
```

**Main Logo (Square):**
```
https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-main-RUb4JPoDmkAAZKiDCKG4Ja.webp
```

**Horizontal Logo:**
```
https://d2xsxph8kpxj0f.cloudfront.net/310519663737402471/9YCBMKVku96umchwuBKxLn/techgrovex-logo-horizontal-dH9ys3537b2q76Ar9Pa2qd.webp
```

---

## 🎨 Design Principles

The TechgroveX logo embodies:

- **Innovation** — Modern geometric globe design
- **Global Reach** — Worldwide connectivity represented by grid
- **Growth** — Bright green accent symbolizing expansion
- **Technology** — Clean lines and digital aesthetic
- **Trust** — Professional and corporate appearance

---

## 📞 Support

For logo-related questions or custom variations, refer to:
- `TECHGROVEX_BRANDING_ANALYSIS.md` — Detailed branding analysis
- `GITHUB_README.md` — Project overview
- `NETLIFY_DEPLOYMENT.md` — Netlify deployment guide

---

## ✨ Next Steps

1. Copy the logo URLs from this guide
2. Update your React components with the URLs
3. Deploy to Netlify
4. Verify logo displays correctly
5. Test on mobile and desktop
6. Monitor performance

---

**Your TechgroveX logo is ready to deploy!**

*Last Updated: 2026-06-11*  
*Version: 3214171c*  
*Status: Ready for Production*
