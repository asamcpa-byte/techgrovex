# TechgroveX — Enterprise Technology Solutions

A professional, award-winning enterprise technology website built with React 19, Express, tRPC, MySQL, and Tailwind CSS.

**Live Demo:** https://techgrovex-9ycbmkvk.manus.space  
**GitHub:** https://github.com/asamcpa-byte/techgrovex  
**Domain:** techgrovex.ca (Hostinger)

---

## 🎯 Overview

TechgroveX is a **full-stack enterprise website** featuring:

- **10 Professional Pages** — Home, About, Services, Technologies, Industries, Portfolio, Blog, Careers, Contact, Service Details
- **Advanced Design System** — Luminous Gradient design with dark/light mode, animations, and responsive layouts
- **Full-Stack Architecture** — React frontend, Express backend, tRPC API, MySQL database
- **Contact Management** — Form with validation, database persistence, admin dashboard
- **Brand Integration** — TechgroveX logo, green accent color (#00CC00), professional typography

---

## 🚀 Quick Start

### Prerequisites
- Node.js 22.13.0+
- npm or pnpm
- MySQL database (for local development)

### Installation

```bash
# Clone the repository
git clone https://github.com/asamcpa-byte/techgrovex.git
cd techgrovex

# Install dependencies
npm install
# or
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

---

## 📋 Project Structure

```
techgrovex/
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # 10 page components
│   │   ├── components/       # Reusable UI components
│   │   ├── lib/              # Data, utilities
│   │   ├── contexts/         # Theme context
│   │   ├── hooks/            # Custom React hooks
│   │   ├── index.css         # Global styles (Tailwind)
│   │   ├── App.tsx           # Router configuration
│   │   └── main.tsx          # React entry point
│   ├── public/               # Static assets
│   └── index.html            # HTML template
├── server/                    # Express backend
│   ├── routers.ts            # tRPC procedures
│   ├── db.ts                 # Database helpers
│   ├── storage.ts            # File storage utilities
│   └── _core/                # Core infrastructure
│       ├── auth.ts           # Authentication
│       ├── oauth.ts          # OAuth integration
│       ├── llm.ts            # LLM integration
│       └── ...
├── drizzle/                   # Database
│   ├── schema.ts             # Database schema
│   └── migrations/           # Migration files
├── shared/                    # Shared types and constants
├── package.json              # Dependencies
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── netlify.toml              # Netlify deployment config
└── README.md                 # This file
```

---

## 🎨 Design System

### Colors
- **Primary Green:** #00CC00 (CTA buttons, accents)
- **Dark Text:** #1a1a1a (Primary text)
- **White:** #FFFFFF (Light backgrounds)
- **Gray:** #F5F5F5 (Secondary backgrounds)
- **Dark Background:** #0D0D0D (Dark mode)

### Typography
- **Headings:** Sora (Google Fonts)
- **Body:** DM Sans (Google Fonts)
- **Numbers:** Space Grotesk (Google Fonts)

### Components
- Responsive navigation with dropdowns
- Service cards with hover effects
- Contact form with validation
- Statistics counter animations
- Particle canvas animations
- Scroll-reveal effects

---

## 🔧 Technology Stack

### Frontend
- **React 19** — UI framework
- **Tailwind CSS 4** — Utility-first CSS
- **Vite** — Build tool
- **TypeScript** — Type safety
- **Wouter** — Lightweight routing
- **shadcn/ui** — Component library
- **Lucide React** — Icons

### Backend
- **Express 4** — Web framework
- **tRPC 11** — Type-safe RPC
- **Node.js** — Runtime
- **TypeScript** — Type safety

### Database
- **MySQL** — Relational database
- **Drizzle ORM** — Database toolkit
- **Drizzle Kit** — Schema management

### Authentication
- **Manus OAuth** — Built-in authentication
- **JWT** — Session management

### Testing
- **Vitest** — Unit testing

---

## 📄 Pages

### 1. Home
- Hero section with particle animations
- Statistics with count-up animations
- Featured services
- Technology stack showcase
- Industries served
- Testimonials
- Call-to-action

### 2. About
- Company story
- Mission and values
- Team information
- Company achievements

### 3. Services
- Service overview
- Featured services with descriptions
- Links to detailed service pages

### 4. Service Detail
- 25+ individual services
- Detailed descriptions
- Pricing information
- Call-to-action

### 5. Technologies
- Complete technology stack
- Tools and frameworks
- Languages and platforms

### 6. Industries
- Industry-specific solutions
- Use cases
- Benefits

### 7. Portfolio
- Case studies
- Project examples
- Results and metrics

### 8. Blog
- Articles and posts
- Industry insights
- Company updates

### 9. Careers
- Job listings
- Company culture
- Application process

### 10. Contact
- Contact form with validation
- Database integration
- Admin dashboard for submissions

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id VARCHAR(255) PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  name VARCHAR(255),
  avatar VARCHAR(512),
  role ENUM('admin', 'user') DEFAULT 'user',
  createdAt BIGINT,
  updatedAt BIGINT,
  lastLogin BIGINT,
  isActive BOOLEAN DEFAULT true
);
```

### Contact Submissions Table
```sql
CREATE TABLE contactSubmissions (
  id VARCHAR(255) PRIMARY KEY,
  firstName VARCHAR(255) NOT NULL,
  lastName VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  message LONGTEXT NOT NULL,
  status ENUM('new', 'read', 'responded', 'archived') DEFAULT 'new',
  createdAt BIGINT NOT NULL,
  updatedAt BIGINT NOT NULL
);
```

---

## 🔌 API Endpoints

All API endpoints are type-safe via tRPC and available at `/api/trpc`

### Contact Procedures
- `contact.submit` — Submit contact form
- `contact.list` — List all submissions (admin only)
- `contact.updateStatus` — Update submission status (admin only)

### Auth Procedures
- `auth.me` — Get current user
- `auth.logout` — Logout user

---

## 🚀 Deployment

### Netlify

1. **Connect Repository**
   - Push code to GitHub
   - Connect GitHub repo to Netlify

2. **Configure Environment**
   - Set environment variables in Netlify dashboard
   - Required: DATABASE_URL, JWT_SECRET, OAuth credentials

3. **Deploy**
   - Netlify automatically builds and deploys on push
   - Build command: `npm run build`
   - Publish directory: `dist/client`

### Hostinger

1. **Upload Files**
   - Extract migration ZIP
   - Upload to public_html

2. **Import Database**
   - Use phpMyAdmin to import SQL file

3. **Configure Domain**
   - Update DNS records
   - Enable SSL certificate

See `HOSTINGER_TECHGROVEX_SETUP.md` for detailed instructions.

---

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

---

## 📦 Build & Deploy

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Database migrations
npm run db:push

# Format code
npm run format
```

---

## 🔐 Security

- HTTPS/SSL encryption
- Type-safe API with tRPC
- Database indexed for performance
- OAuth authentication
- CORS configured
- Rate limiting on forms
- Input validation
- SQL injection prevention

---

## 🎯 Features

✅ Responsive design (mobile, tablet, desktop)  
✅ Dark/Light mode toggle  
✅ Advanced animations and transitions  
✅ Contact form with validation  
✅ Admin dashboard  
✅ Database persistence  
✅ OAuth authentication  
✅ Performance optimized  
✅ SEO ready  
✅ Accessibility compliant  

---

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

## 📄 License

This project is proprietary. All rights reserved.

---

## 🙏 Credits

Built with modern web technologies and best practices.

- **Design:** Luminous Gradient design system
- **Frontend:** React 19, Tailwind CSS 4, TypeScript
- **Backend:** Express 4, tRPC 11, Node.js
- **Database:** MySQL, Drizzle ORM
- **Hosting:** Netlify, Hostinger

---

## 📝 Changelog

### Version 3214171c (Latest)
- Extracted and integrated TechgroveX logo
- Updated color scheme to bright green (#00CC00)
- Updated all CTA buttons and accents
- Added Netlify configuration
- Complete GitHub repository setup

### Version fc9df35d
- Added full-stack database backend
- Implemented contact form with API
- Added admin dashboard
- 10 passing vitest tests

### Version 2c3d5ea2
- Complete 10-page enterprise website
- Luminous Gradient design system
- Dark/light mode support
- Advanced animations

---

**Ready to launch? Clone this repo and deploy to Netlify or Hostinger!**

For deployment guides, see:
- `HOSTINGER_TECHGROVEX_SETUP.md` — Hostinger deployment
- `netlify.toml` — Netlify configuration
- `ASSETS_MANIFEST.md` — Asset inventory

---

*Last Updated: 2026-06-11*  
*Version: 3214171c*  
*Status: Production Ready*
