# xfuse Portfolio

A stunning, modern portfolio website for xfuse - a leading digital agency specializing in web development, e-commerce, automation, and design services.

## Features

### 🌍 Multi-language Support
- **English** and **Arabic** (RTL) support
- Seamless language switching
- Complete translations for all content

### 🌓 Dark/Light Mode
- Automatic theme detection based on system preferences
- Manual theme toggle
- Smooth transitions between themes
- Theme persistence using localStorage

### 📱 Fully Responsive
- Mobile-first design approach
- Optimized for all screen sizes
- Touch-friendly navigation

### ✨ Modern UI/UX
- Gradient backgrounds and effects
- Smooth animations with Framer Motion
- Interactive hover effects
- Professional typography
- Clean and elegant design

### 🎨 Sections

1. **Hero Section**
   - Eye-catching introduction
   - Call-to-action buttons
   - Animated statistics
   - Smooth scroll indicator

2. **Services** (5 services)
   - E-Commerce Stores
   - Landing Pages
   - Custom Websites
   - Automation Solutions
   - Corporate Websites

3. **Projects** (10 featured projects)
   - 2 E-commerce projects
   - 2 Landing page projects
   - 2 Custom website projects
   - 2 Automation projects
   - 2 Corporate website projects
   - Filterable by category
   - Hover effects and animations

4. **About**
   - Company introduction
   - Statistics showcase
   - Visual branding elements

5. **Contact**
   - Contact form
   - Contact information
   - Location map placeholder

6. **Footer**
   - Social media links
   - Quick navigation
   - Services overview

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Internationalization:** next-intl
- **Theme Management:** React Context API

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd xfuse-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
xfuse-portfolio/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx       # Root layout with theme provider
│   │   ├── page.tsx         # Main page
│   │   └── globals.css      # Global styles
│   └── page.tsx             # Root redirect
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── Services.tsx         # Services section
│   ├── Projects.tsx         # Projects showcase
│   ├── About.tsx            # About section
│   ├── Contact.tsx          # Contact form
│   └── Footer.tsx           # Footer
├── contexts/
│   └── ThemeContext.tsx     # Theme management
├── messages/
│   ├── en.json              # English translations
│   └── ar.json              # Arabic translations
├── i18n.ts                  # i18n configuration
├── middleware.ts            # Next.js middleware for i18n
└── tailwind.config.ts       # Tailwind configuration
```

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
- Primary colors (blue tones)
- Accent colors (purple/pink tones)

### Content
Update translations in:
- `messages/en.json` for English
- `messages/ar.json` for Arabic

### Projects
Modify the projects array in `components/Projects.tsx` to add/edit projects

### Services
Update services in `components/Services.tsx` and translation files

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized for Core Web Vitals
- Server-side rendering (SSR)
- Image optimization
- Code splitting
- Minimal bundle size

## License

© 2025 xfuse. All rights reserved.

## Contact

- Email: hello@xfuse.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ by xfuse
