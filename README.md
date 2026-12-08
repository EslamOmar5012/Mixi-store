# Mixi Store – Advanced React Architecture

Frozen fruit finished with premium sauce (`فواكه مجمدة بالصوص الفاخر`), structured using a scalable feature-driven React architecture.

## Folder Structure

```text
mixi-store-advanced/
├── public/
│   └── assets/images/          # Static brand & product photography
├── src/
│   ├── app/                    # Root App shell & provider composition
│   ├── assets/styles/          # Global design tokens, reset & theme variables
│   ├── components/             # Shared layout & reusable UI primitives
│   │   ├── layout/             # Header & Footer
│   │   └── ui/                 # Reusable Button primitive
│   ├── config/                 # Environment & site metadata configuration
│   ├── constants/              # App-wide constants (storage keys, currency)
│   ├── context/                # React Context providers (CartContext)
│   ├── features/               # Domain-isolated feature modules
│   │   ├── cart/               # CartDrawer, CartItem & WhatsApp order builder
│   │   ├── hero/               # Hero banner section
│   │   ├── products/           # ProductGrid, ProductCard & catalog data
│   │   └── showcase/           # FeatureHighlight & GallerySection
│   ├── hooks/                  # Custom reusable hooks (localStorage, keydown)
│   ├── utils/                  # Formatting utilities
│   └── main.jsx                # Application entry point
├── .env.example                # Environment variable template
├── jsconfig.json               # Path alias configuration (@/*)
├── package.json                # Dependencies & scripts
└── vite.config.js              # Vite configuration with @ alias
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment (optional):**
   Copy `.env.example` to `.env` and update `VITE_WHATSAPP_NUMBER`.
3. **Start development server:**
   ```bash
   npm run dev
   ```
