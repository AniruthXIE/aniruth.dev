# Aniruth Ketsakul - Portfolio Website

A modern, professional portfolio website built with Next.js 15, featuring multi-theme support, CMS integration, and PDF export capability.

## 🚀 Tech Stack

- **Framework:** Next.js 15 + React 19
- **Styling:** TailwindCSS 4.x
- **CMS:** Sanity CMS
- **Auth:** NextAuth.js v5 (GitHub OAuth)
- **Deployment:** GitHub Pages

## ✨ Features

- 🎨 **4 Theme Modes:** Minimal, Dark, Creative, Professional
- 📄 **PDF Export:** Download CV as PDF with one click
- 📝 **CMS Integration:** Manage content via Sanity CMS
- 🔐 **Admin Dashboard:** Protected admin area for content management
- 📱 **Fully Responsive:** Mobile-first design
- 🎯 **SEO Optimized:** Built-in metadata and optimization

## 📁 Project Structure

```
aniruth.dev/
├── app/                      # Next.js App Router
│   ├── (routes)/
│   │   ├── page.tsx          # Home (CV)
│   │   ├── projects/         # Projects showcase
│   │   ├── blog/             # Blog listing + detail
│   │   ├── contact/          # Contact form
│   │   └── admin/            # Admin dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css
├── components/
│   ├── sections/             # CV section components
│   ├── navigation.tsx
│   ├── theme-switcher.tsx
│   ├── pdf-export.tsx
│   └── project-card.tsx
├── lib/
│   ├── sanity.ts             # Sanity client
│   ├── auth.ts               # NextAuth config
│   └── theme-context.tsx     # Theme provider
├── sanity/
│   └── schemas/              # CMS schemas
└── public/
```

## 🛠️ Setup Instructions

### 1. Clone & Install

```bash
git clone https://github.com/your-username/aniruth.dev.git
cd aniruth.dev
npm install
```

### 2. Environment Variables

Create `.env.local`:

```bash
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Formspree
NEXT_PUBLIC_FORMSPREE_FORM_ID=your_form_id
```

### 3. Setup Sanity CMS

```bash
npx sanity@latest init
```

Import schemas from `sanity/schemas/` directory.

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

1. Push to `main` branch
2. GitHub Actions will auto-deploy to GitHub Pages
3. Site will be available at `https://username.github.io/aniruth.dev/`

## 🔐 GitHub OAuth Setup

1. Go to GitHub → Settings → Developer settings → OAuth Apps
2. Create new OAuth App
3. Set callback URL: `http://localhost:3000/api/auth/callback/github` (dev) or `https://username.github.io/aniruth.dev/api/auth/callback/github` (prod)
4. Copy Client ID & Secret to `.env.local`

## 📝 Content Management

### Via Sanity CMS

1. Access Sanity Studio at `https://your-project-id.sanity.studio`
2. Edit content types: Profile, Experience, Education, Skills, Projects, Blog
3. Changes reflect immediately on the site

### Via Admin Dashboard

1. Visit `/admin/login`
2. Sign in with GitHub
3. Access quick links to Sanity CMS and GitHub

## 🎨 Theme System

The site supports 4 themes:

- **✨ Minimal:** Clean, modern design
- **🌙 Dark:** Developer-friendly dark mode
- **🎨 Creative:** Vibrant gradient background
- **💼 Professional:** Corporate style

Click the theme buttons in the top-right corner to switch.

## 📄 PDF Export

To export CV as PDF:
1. Visit the home page
2. Click "Export PDF" button
3. Select "Save as PDF" in print dialog

## 🚀 Deployment Status

- **Framework:** Next.js 15
- **Node Version:** 20.x
- **Build Output:** Static (`out` directory)
- **Deploy Target:** GitHub Pages

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Author

**Aniruth Ketsakul**
- GitHub: [@aniruth](https://github.com/aniruth)
- Email: aniruthopal@gmail.com
- Line: Pal_Aniruth

---

Built with ❤️ using Next.js 15 + TailwindCSS
