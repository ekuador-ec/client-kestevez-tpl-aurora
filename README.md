# Portfolio Template Aurora

A modern, fast, and highly customizable personal portfolio template built with **Astro**. This template features a clean UI, smooth View Transitions, Dark/Light mode support, and dynamic content injection via JSON.

Created for [Ekuador](https://github.com/ekuador-ec).

## 🌟 Features

- **Astro 3+**: Ultra-fast performance with zero client-side JavaScript by default.
- **View Transitions**: Seamless, app-like page navigation with smooth scroll-reveal animations.
- **Dark/Light Theme**: Built-in theme toggler with `localStorage` persistence and flash-prevention.
- **Dynamic Content**: Fully driven by a central `persona.json` file for easy updates without touching the components' source code.
- **WhatsApp Widget**: A floating, highly configurable WhatsApp contact button with business hours support and smart footer detection.
- **SEO Optimized**: Pre-configured meta tags, Open Graph, and Twitter Cards.
- **Responsive Design**: Mobile-first architecture using custom CSS properties and modern layouts.
- **SVG Sprite System**: Efficient icon management via a single SVG sprite for crisp rendering.

## 🚀 Project Structure

```text
/
├── public/                # Static assets (images, icons, fonts)
│   └── icons/
│       └── sprite.svg     # Centralized SVG icons
├── src/
│   ├── components/        # Reusable UI components (Hero, About, Skills, etc.)
│   ├── data/
│   │   └── persona.json   # 💡 Central data file (Edit this to update content!)
│   ├── layouts/           # Page wrappers (Layout, BlogLayout)
│   ├── pages/             # File-based routing (index.astro, blog, contacto)
│   └── styles/
│       └── global.css     # Global CSS variables, reset, View Transition animations
├── astro.config.mjs       # Astro configuration
└── package.json
```

## 🛠️ Prerequisites

It is highly recommended to use **pnpm** as the package manager for this project to ensure dependency resolution matches the lockfile.

- Node.js (v18.14.1 or higher)
- [pnpm](https://pnpm.io/installation) (v8+ recommended)

## 📦 Getting Started

1. **Navigate to the project directory**.

2. **Install dependencies** using `pnpm`:
   ```bash
   pnpm install
   ```

3. **Start the local development server**:
   ```bash
   pnpm run dev
   ```
   The site will be available at `http://localhost:4321`.

4. **Build for production**:
   ```bash
   pnpm run build
   ```
   This will generate an optimized static build inside the `./dist/` folder.

5. **Preview the production build locally**:
   ```bash
   pnpm run preview
   ```

## 📝 Customization

To customize the portfolio with your own information, simply open `src/data/persona.json` and update the fields. The entire website (hero text, social links, experience timeline, skills carousel, and SEO meta tags) will automatically reflect your changes.

## 👨‍💻 Author

Developed by [@jmvillanueva-dev](https://github.com/jmvillanueva-dev).
Created for [@ekuador-ec](https://github.com/ekuador-ec).
