# SPECXY - Premium Optical Brand Website

A premium optical brand website UI mockup built with Next.js, React, TypeScript, and Tailwind CSS.

## 🎨 Design System

### Color Palette
- **Primary**: #000000 (Jet Black)
- **Secondary**: #4A90E2 (Cool Blue)
- **Accent**: #FFFFFF (White)
- **UI Grey Light**: #F2F2F2
- **UI Grey**: #D9D9D9
- **Highlight**: #7FDBFF

### Typography
- Primary Fonts: Poppins, Inter, SF Pro Display
- System fallback: system-ui, sans-serif

### Spacing
- 8px grid system throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── page.tsx          # Home page
│   ├── about/
│   │   └── page.tsx      # About page
│   ├── contact/
│   │   └── page.tsx      # Contact page
│   ├── components/
│   │   └── page.tsx      # Component library showcase
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Dropdown.tsx
│   │   ├── Card.tsx
│   │   ├── ProductCard.tsx
│   │   ├── TestimonialCard.tsx
│   │   ├── BlogCard.tsx
│   │   ├── CategoryCard.tsx
│   │   ├── Pagination.tsx
│   │   ├── TagChip.tsx
│   │   ├── PriceSlider.tsx
│   │   ├── StarRating.tsx
│   │   ├── Viewer3D.tsx
│   │   ├── Toast.tsx
│   │   ├── Modal.tsx
│   │   ├── Chatbot.tsx
│   │   ├── CurrencyDropdown.tsx
│   │   └── LanguageSelector.tsx
│   ├── navigation/
│   │   ├── Navbar.tsx     # Main navigation
│   │   └── MegaMenu.tsx   # Mega menu component
│   ├── Header.tsx         # Header with logo animation
│   ├── Footer.tsx         # Footer component
│   └── ThemeToggle.tsx    # Dark mode toggle
└── ...
```

## 🎯 Features

### Component Library
- ✅ Buttons (primary, secondary, ghost)
- ✅ Inputs, dropdowns, search bars
- ✅ Cards (product, testimonial, blog, category)
- ✅ Navigation bars (desktop + mobile)
- ✅ Mega menu
- ✅ Pagination
- ✅ Tag chips / Filters
- ✅ Price slider
- ✅ Product rating stars
- ✅ 3D viewer frame placeholder
- ✅ Notifications / toasts
- ✅ Modal windows
- ✅ Light + Dark mode support
- ✅ Language selector with flags
- ✅ Currency dropdown
- ✅ Chatbot floating icon

### Pages
1. **Home Page**
   - Hero section with center-aligned logo
   - "Try 3D Specs" CTA
   - Category grid (Men/Women/Kids/Blue Light/Premium)
   - Featured Specs carousel (10 sample designs)
   - 3D viewer showcase
   - Testimonials slider
   - Blog preview
   - Newsletter signup
   - Footer with expanded links

2. **About Page**
   - Premium brand story
   - Mission
   - Quality assurance
   - Material quality
   - Manufacturing
   - Sustainability

3. **Contact Page**
   - Functional form UI
   - Store locations preview
   - Support card
   - Chatbot popup preview

### Animations
- Logo scroll animation (center → top-left)
- Smooth transitions and hover effects
- Framer Motion animations throughout

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design Principles

- **8px Grid System**: Consistent spacing throughout
- **Clean Gradients**: Subtle gradients for depth
- **Modern Shadows**: Elevation and depth
- **Premium Aesthetic**: High-end optical brand feel
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG compliant components

## 🌙 Dark Mode

Dark mode is supported via the theme toggle in the navigation bar. The theme preference is saved to localStorage.

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Customization

All colors, spacing, and typography can be customized in:
- `tailwind.config.js` - Theme configuration
- `app/globals.css` - Global CSS variables

## 📄 License

This project is a UI mockup for demonstration purposes.

