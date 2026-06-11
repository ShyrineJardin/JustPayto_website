# JustPay.to Landing Page

Modern, clean landing page built with React + Vite + Tailwind CSS.

## Project Structure

```
justpayto/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component
    ├── styles/
    │   └── index.css         # Tailwind directives + custom animations
    └── components/
        ├── Navbar.jsx        # Sticky nav with scroll effect
        ├── Hero.jsx          # Hero section + interactive payment card
        ├── Features.jsx      # Features grid
        └── CtaFooter.jsx     # CTA banner + footer
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy to Vercel, Netlify, or any static host.

## Customization

- **Colors** — Edit `tailwind.config.js` under `theme.extend.colors`. Primary blue is `#009cde`.
- **Content** — Update copy directly in each component file.
- **Payment methods** — Edit the `paymentMethods` array in `Hero.jsx`.
- **Features** — Edit the `features` array in `Features.jsx`.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Inter font](https://fonts.google.com/specimen/Inter) via Google Fonts
