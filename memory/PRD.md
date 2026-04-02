# Product Requirements Document - YDLF Website

**Project Name**: Youth Digital Literacy Foundation (YDLF) Website  
**Date Created**: March 28, 2026  
**Last Updated**: March 28, 2026 (Multi-page restructure completed)

---

## Original Problem Statement

Create a modern, minimal, and professional website for Youth Digital Literacy Foundation (YDLF), a youth-led organization focused on digital literacy, youth empowerment, and social impact.

### Core Requirements

#### Design Aesthetic
- Clean white background (no dark/black backgrounds)
- Minimal, premium, soft visual style
- Subtle gradients using warm tones (peach, coral) mixed with soft tech colors (light blue, purple)
- Modern, clean, highly readable typography
- Proper spacing, alignment, non-cluttered layout
- Smooth animations and transitions
- Fully responsive (mobile-first design)
- Fixed header navigation

#### Website Structure (Multi-page)
**Navigation**: Home, Programs, About Us, Partnerships, Contact

**Page 1 - Home (Landing)**
1. **Hero Section**: Strong headline, subtext, CTA buttons, floating cards animation
2. **About YDLF**: Brief introduction about youth-led initiative
3. **Our Impact**: Highlight workshops, community initiatives, skill development (4 cards)
4. **About the Founder**: Arkashish Sarma Bordoloi - photo, bio, achievements
5. **Accreditations**: Logos for MeitY and MY Bharat
6. **CTA Section**: "Be a part of the movement"

**Page 2 - Programs**
- Detailed program cards with features
- Social Impact Wing, Digital Literacy Workshops, Industry Collaborations, Innovation Labs
- CTA for program applications

**Page 3 - About Us**
- Mission & Vision cards
- Our Story
- Detailed founder section
- Core values (4 value cards)

**Page 4 - Partnerships/MOUs**
- Partnership cards with status badges
- MOU section with benefits
- CTA for partnership inquiries

**Page 5 - Contact**
- Contact form (functional frontend)
- Contact information cards
- Social media links
- Email, phone, location

**Footer**: Shared across all pages with quick links, contact info, social links

---

## User Personas

### Primary Users
- **Youth (16-25 years)**: Looking for skill development and community
- **Educators**: Interested in digital literacy programs
- **Partners/Organizations**: Potential collaborators
- **Parents**: Seeking opportunities for their children

---

## Architecture & Tech Stack

### Frontend
- **Framework**: React with React Router (multi-page)
- **Styling**: Tailwind CSS with custom CSS
- **Components**: Shadcn UI (Button, Card)
- **Icons**: Lucide React
- **Animations**: CSS animations (fade-in, float, transitions)
- **Navigation**: Fixed header with mobile responsive menu

### File Structure
```
/app/frontend/src/
├── components/
│   ├── Header.jsx (fixed navigation)
│   ├── Footer.jsx (shared footer)
│   └── ui/ (shadcn components)
├── pages/
│   ├── Landing.jsx (home page)
│   ├── Programs.jsx
│   ├── AboutUs.jsx
│   ├── Partnerships.jsx
│   └── Contact.jsx
├── mock/
│   └── data.js (all website content)
├── styles/
│   ├── Landing.css
│   ├── Header.css
│   └── Pages.css
└── App.js (routing)
```

---

## What's Been Implemented ✅

**Date**: March 28, 2026

### Multi-page Structure
1. ✅ Fixed header with logo and navigation menu
2. ✅ Responsive mobile menu (hamburger)
3. ✅ 5 complete pages with routing
4. ✅ Shared footer component across pages
5. ✅ Active page indication in navigation

### Home/Landing Page
1. ✅ Hero section with gradient headline, floating animated cards
2. ✅ About YDLF section with highlights
3. ✅ Impact section with 4-card grid (warm gradient icons)
4. ✅ **About the Founder section** - Arkashish Sarma Bordoloi with circular placeholder, bio, achievements
5. ✅ Accreditations section with MeitY and MY Bharat placeholders
6. ✅ CTA section with gradient background
7. ✅ Smooth scroll animations (fade-in on view)

### Programs Page
1. ✅ Page hero section
2. ✅ Detailed program cards (4 programs)
3. ✅ Feature lists for each program
4. ✅ CTA box for applications

### About Us Page
1. ✅ Mission & Vision grid
2. ✅ Our Story section
3. ✅ Large founder detail section
4. ✅ Core values (4 cards)

### Partnerships Page
1. ✅ Partnership cards with status badges and metadata
2. ✅ MOU section with benefits grid
3. ✅ Partnership CTA

### Contact Page
1. ✅ Functional contact form (frontend)
2. ✅ Contact information cards
3. ✅ Social media links
4. ✅ Form validation

### Design Features
- ✅ Fixed header with gradient logo circle
- ✅ Warm gradient (coral/peach) for Impact icons
- ✅ Tech gradient (purple/blue) for Programs icons
- ✅ Circular founder placeholder image (ASB initials)
- ✅ Hover effects on all cards and buttons
- ✅ Mobile responsive hamburger menu
- ✅ Page transitions and animations
- ✅ Consistent footer across all pages

---

## Prioritized Backlog

### P0 - Critical (User Inputs Needed)
- [ ] Upload MeitY logo
- [ ] Upload MY Bharat logo
- [ ] Upload founder photo (Arkashish Sarma Bordoloi)
- [ ] Add Google Form link for "Join Now" CTAs
- [ ] Update email address (currently: contact@ydlf.org)
- [ ] Update phone number (currently: +91 XXXXX XXXXX)
- [ ] Add Instagram URL
- [ ] Add LinkedIn URL
- [ ] Add Twitter URL
- [ ] Add Linktree URL
- [ ] Add location/address details

### P1 - High Priority Features (Backend)
- [ ] Backend API for contact form submission
- [ ] Database to store contact form entries
- [ ] Email notification system for form submissions
- [ ] Newsletter signup functionality
- [ ] Program application backend

### P2 - Content Enhancement
- [ ] Add hero section background images
- [ ] Add testimonials section with student success stories
- [ ] Add statistics/metrics section (students trained, workshops conducted)
- [ ] Add image gallery of past events
- [ ] Founder detailed bio and achievements expansion

### P3 - Nice to Have
- [ ] Blog section for updates and articles
- [ ] Events calendar with upcoming workshops
- [ ] Resource library/downloads section
- [ ] Volunteer/mentor signup form
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Search functionality

---

## Next Tasks

1. **Immediate**: Get user inputs for logos, founder photo, links, and contact info
2. **Phase 2**: Backend development for contact form
3. **Phase 3**: Add real content images and testimonials
4. **Phase 4**: Add blog and events sections

---

## Technical Notes

- All mock data is centralized in `/app/frontend/src/mock/data.js`
- Color palette: Warm (coral #ff6b6b, peach #ffa07a) + Tech (purple #667eea, blue #764ba2)
- No dark backgrounds used anywhere on the site
- All animations are subtle and professional
- Design follows agency-quality standards
- Fixed header adds 80px padding to body
- Mobile breakpoints: 768px, 480px
- Contact form uses controlled components (React state)

---

## Founder Information

**Name**: Arkashish Sarma Bordoloi  
**Role**: Founder & Director  
**Placeholder Image**: Circular gradient with "ASB" initials  
**Bio**: (Placeholder text provided, awaiting detailed bio)  
**Achievements**: Youth Leadership, Community Impact, Digital Literacy Advocate

---

## Image Assets Available

1. Hero: https://images.unsplash.com/photo-1609668103965-fc5082e6622f
2. About: https://images.pexels.com/photos/7548729/pexels-photo-7548729.jpeg
3. Programs BG: https://images.unsplash.com/photo-1759646827278-27c5733e0cee
4. Learning: https://images.pexels.com/photos/4443160/pexels-photo-4443160.jpeg
5. Collaboration: https://images.unsplash.com/photo-1501504905252-473c47e087f8
Updated: Sat Mar 28 11:37:23 UTC 2026
