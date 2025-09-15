# ReucStack - Professional Interview Services

A modern, professional website for ReucStack, a company providing outsourced skill-based interviews for hiring. Built with Next.js, TailwindCSS, and GSAP animations.

## 🚀 Features

- **Professional Design**: Clean, modern interface with blue highlights and professional color scheme
- **Responsive Layout**: Fully responsive design that works on all devices
- **GSAP Animations**: Smooth, professional animations throughout the site
- **Complete Navigation**: Fixed navbar with mobile-friendly hamburger menu
- **Contact Form**: Functional contact form with validation and success states
- **Calendly Integration**: Ready for Calendly booking widget integration
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 📋 Pages

### 🏠 Home Page
- Hero section with compelling value proposition
- Services overview with three main offerings
- "How It Works" process explanation
- Strong call-to-action sections
- Trust indicators and social proof

### 🛠️ Services Page
- Detailed descriptions of interview types:
  - Technical Interviews
  - Soft Skills Assessment
  - Role-based Evaluations
- Technology coverage and expertise areas
- Key features and benefits
- Pricing and consultation CTAs

### 👥 About Page
- Company mission and vision
- "Why Choose Us" section with key differentiators
- Team member profiles with photos
- Company statistics and achievements
- Professional background and expertise

### 📞 Contact Page
- Contact form with Name, Email, Company, Message fields
- Contact information and business hours
- Calendly integration placeholder
- FAQ section
- Multiple ways to get in touch

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: TailwindCSS 4.0
- **Animations**: GSAP 3.13
- **Components**: shadcn/ui with Radix UI
- **Icons**: Lucide React
- **Typography**: Geist Sans & Geist Mono fonts
- **Language**: TypeScript

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── about/page.tsx          # About page
│   ├── contact/page.tsx        # Contact page
│   ├── services/page.tsx       # Services page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigation component
│   │   └── Footer.tsx          # Footer component
│   ├── ui/
│   │   ├── button.tsx          # Button component
│   │   ├── card.tsx            # Card component
│   │   ├── input.tsx           # Input component
│   │   └── textarea.tsx        # Textarea component
│   └── ContactForm.tsx         # Contact form component
└── lib/
    └── utils.ts                # Utility functions
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#2563eb` (blue-600)
- **Background**: White with subtle gray sections
- **Text**: Gray-900 for headings, Gray-600 for body text
- **Accents**: Green, Purple, Orange for different sections

### Typography
- **Headings**: Bold weights with proper hierarchy
- **Body Text**: Regular weight, good line height
- **Buttons**: Semibold text with appropriate sizing

### Components
- **Cards**: Subtle shadows with hover effects
- **Buttons**: Primary blue with white text, outline variants
- **Forms**: Clean inputs with proper validation states
- **Navigation**: Fixed header with smooth mobile menu

## 🔧 Customization

### Adding New Pages
1. Create new page file in `src/app/[page-name]/page.tsx`
2. Add navigation link to `src/components/layout/Navbar.tsx`
3. Follow existing pattern for GSAP animations and styling

### Calendly Integration
Replace the placeholder in `src/app/contact/page.tsx` with your actual Calendly embed code:

```jsx
// Replace the placeholder div with:
<div className="calendly-inline-widget" data-url="YOUR_CALENDLY_URL" style={{minWidth:'320px',height:'630px'}}></div>
```

### Contact Form Backend
The contact form currently shows a success message. To make it functional:
1. Set up a backend endpoint or service (Netlify Forms, Formspree, etc.)
2. Update the `handleSubmit` function in `ContactForm.tsx`
3. Add proper error handling

## 📱 Mobile Responsiveness

The site is fully responsive with:
- Mobile-first design approach
- Hamburger menu for mobile navigation
- Responsive grid layouts
- Optimized touch targets
- Readable typography on all screen sizes

## 🌟 Performance

- **Next.js App Router** for optimal performance
- **Image optimization** with Next.js Image component placeholders
- **Font optimization** with Next.js font loading
- **Code splitting** automatic with Next.js
- **GSAP animations** optimized for performance

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
The site can be deployed to any platform that supports Node.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 📝 License

This project is built for ReucStack. All rights reserved.

## 🤝 Contributing

This is a client project. For modifications or updates, please contact the development team.

---

Built with ❤️ using Next.js, TailwindCSS, and GSAP