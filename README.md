# Next Enterprise Starter

Production-ready Next.js template with TypeScript, Tailwind CSS, Zod environment validation, dark mode, health checks, and CI/CD.

## Features

- **Next.js 15** with App Router and standalone output
- **TypeScript** with strict mode
- **Tailwind CSS v4** for styling
- **Zod** environment variable validation
- **Dark mode** with system-aware toggle (light/dark/auto)
- **Security headers** via middleware
- **Health check** endpoint at `/api/health`
- **GitHub Actions** CI pipeline (lint + typecheck + build)
- **Utility functions** (cn, formatDate, formatRelativeTime, truncate)

## Getting Started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    page.tsx              - Landing page
    layout.tsx            - Root layout with Header/Footer
    dashboard/page.tsx    - Dashboard with stats and activity
    api/health/route.ts   - Health check endpoint
  components/
    Header.tsx            - Sticky header with navigation
    Footer.tsx            - Footer with links
    ThemeToggle.tsx        - Light/dark/system theme toggle
  lib/
    env.ts                - Zod environment validation
    utils.ts              - Utility functions
  middleware.ts           - Security headers and request logging
```

## Author

idirdev

---

## 🇫🇷 Français

Template Next.js entreprise prêt pour la production avec TypeScript, Tailwind CSS, validation Zod des variables d'environnement, mode sombre, health checks et CI/CD.

### Fonctionnalités

- **Next.js 15** avec App Router et sortie standalone
- **TypeScript** en mode strict
- **Tailwind CSS v4** pour le style
- **Zod** pour la validation des variables d'environnement
- **Mode sombre** avec bascule système (clair/sombre/auto)
- **En-têtes de sécurité** via middleware
- **Endpoint de health check** sur `/api/health`
- **Pipeline CI GitHub Actions** (lint + typecheck + build)

### Démarrage rapide

```bash
cp .env.example .env.local
npm install
npm run dev
```
