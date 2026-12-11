# Sachin Athukorala — Portfolio Content

> All content extracted for rebuilding as a plain HTML + Bootstrap site.
> **Excluded:** music player, resume download, welcome/intro animation, theme toggle logic, GSAP/Lenis animations, drag-to-reveal, PWA manifest.

---

## Site Metadata

| Field         | Value                                                     |
| ------------- | --------------------------------------------------------- |
| Title         | Sachin Athukorala \| Full-stack Developer                 |
| Description   | The portfolio of Sachin Athukorala, Full-stack Developer. |
| Site Name     | Sachin's Portfolio                                        |
| App Name      | SachinAthu                                                |
| Canonical URL | https://sachinathu.dev                                    |
| Locale        | en_US                                                     |

---

## Personal Information

- **Name:** Sachin Athukorala
- **Email:** sachin2262716@gmail.com
- **Phone:** +94-71-707-3470
- **Address:** No 131/1, Sandalla, Yalagala Road, Horana 12400, Sri Lanka (LK)

---

## Design Tokens

### Color Palette

| Token          | Light Mode | Dark Mode |
| -------------- | ---------- | --------- |
| Background     | `#F5F5F5`  | `#1E1E1E` |
| Text           | `#212121`  | `#F5F5F5` |
| Primary (Pink) | `#E91E63`  | `#E91E63` |
| Accent (Teal)  | `#008080`  | `#008080` |
| Subtext        | `#525252`  | `#E6E6E6` |

### Typography

- **Font Family:** Montserrat (Google Fonts, variable weight 400–700)
- **Heading 1 (h1):** `font-size: clamp(3.5rem, 11vw, 10rem); font-weight: 600; line-height: 1;`
- **Heading 2 (section titles):** `font-size: 3.75rem (text-6xl) to 8rem (text-9xl) responsive; font-weight: 500;`
- **Paragraph 1:** `font-size: 1.25rem to 1.5rem; line-height: 1.625;`
- **Paragraph 2:** `font-size: 1.125rem to 1.25rem; line-height: 1.625;`

### Border Radius

- **Pill-shaped buttons:** `border-radius: 9999px` (rounded-full)
- **Cards/images:** `border-radius: 1.5rem` (rounded-3xl) or `0.125rem` (rounded-sm)

### Background Pattern

- Subtle grid pattern overlay across the entire page (fixed, behind all content, non-interactive).

### Heading Dot

- Every section heading ends with a pink dot: `About Me.` / `Tech Stack.` / `Experience.` / `My Works.` / `Contact Me.`

---

## Page Structure (Single-Page)

Vertical scroll with 6 sections:

1. **Hero** (`#hero`)
2. **About Me** (`#about`)
3. **Tech Stack** (`#techstack`)
4. **Experience** (`#experience`)
5. **My Works** (`#works`)
6. **Contact Me** (`#contact`)

---

## Header

Fixed header bar containing:

- **Logo:** `SachinAthu _ ;` (on desktop) / `Sachin` (on mobile)
- **Hamburger menu button** (visible on screens < 1536px)

---

## Navigation (Fullscreen Overlay)

When hamburger is clicked, a fullscreen overlay shows 5 nav items (Hero is the logo/header itself):

| #   | Title      | Section ID    |
| --- | ---------- | ------------- |
| 2   | About      | `#about`      |
| 3   | Tech Stack | `#techstack`  |
| 4   | Experience | `#experience` |
| 5   | Works      | `#works`      |
| 6   | Contact    | `#contact`    |

---

## Social Links

| Platform   | URL                                              |
| ---------- | ------------------------------------------------ |
| GitHub     | https://github.com/SachinAthu                    |
| LinkedIn   | https://www.linkedin.com/in/sachinathu/          |
| CodePen    | https://codepen.io/sachinathu                    |
| HackerRank | https://www.hackerrank.com/profile/sachin2262716 |
| LeetCode   | https://leetcode.com/sachin2262716               |

---

---

## Section 1 — Hero

**Name (h1):**

```
Sachin
Athukorala
```

**Subtitle:**

```
Full-stack Developer;
```

**Social Icons (bottom-right):** GitHub icon + LinkedIn icon

---

## Section 2 — About Me

**Heading:** `About Me.`

**Paragraph 1:**

> I'm a **Full-stack Developer** from Sri Lanka, currently freelancing since November 2024, primarily focused on **Web Development**, creating beautiful and efficient web applications. I'm also interested in developing **mobile and desktop applications**. I enjoy my time learning new things, developing some cool stuff, and messing around with my computer.

**Paragraph 2:**

> I'm **open to work** where I can contribute, and improve my skills while providing my best effort. If you have a suitable opportunity that matches my skills, feel free to **contact me**.

---

## Section 3 — Tech Stack

**Heading:** `Tech Stack.`

**Intro text:**

> These are the languages, frameworks, and tools I generally use.
> And I am always ready to learn and adapt to new ones if necessary.

**Filter categories:** All | Frontend | Backend | Mobile | Other

### Full List by Category

**Frontend:**
HTML, CSS, SCSS, JavaScript, TypeScript, React, Astro, Tailwind, Webflow, GSAP, TanStack

**Backend:**
Python, Node.js, Django REST Framework, MongoDB, MySQL, Firebase, Express.js, GraphQL

**Cross (Frontend + Backend):**
Next.js, Django

**Mobile:**
Flutter, React Native, Expo

**Other:**
Docker, Git, VS Code, Antigravity, OpenCode, OpenRouter, Open WebUI, Postman, ClickUp, Digital Ocean, Vercel, GitHub, Railway, Firebase

---

## Section 4 — Experience

**Heading:** `Experience.`

### 01. Full-stack Developer — Freelance

**Date:** November 2024 - Present

> Currently working as a freelance developing web and mobile applications.

**Technologies:** HTML, CSS, SCSS, JavaScript, TypeScript, React, Astro, Next.js, Tailwind, GSAP, Node.js, Flutter, React Native, Docker, GCP, Webflow, Responsive Web Design, SEO, ClickUp

---

### 02. Associate Software Engineer — SPEMAI (Pvt) Ltd.

**Date:** December 2021 - March 2023

> I contributed development of Onepay's admin dashboards, developed a ticket booking application, documentations and email templates.

**Technologies:** HTML, CSS, JavaScript, TypeScript, React, Angular, Bootstrap, Node.js, Slate, Jira

---

### 03. Intern Full-stack Developer — Sri Lanka Institute of Information Technology

**Date:** November 2020 - May 2021

> Worked as a Full Stack Developer in Culturally Sensitive Autism Assessment Tool (CSAAT) research project. Developed two web applications (Video Uploading tool, Video Trimming tool).

**Technologies:** HTML, CSS, JavaScript, Python, React, Django, Django REST Framework, MySQL, Git

---

## Section 5 — My Works

**Heading:** `My Works.`

Three work items shown as cards — each links to its case study page.

### 1. Voxitec website

- **Description:** Discover how I developed a complete business website for Voxitec (a tech startup) for a showcase their worth and carry their image to the world. Learn about the business challenges, technical solutions, and key results in this in-depth case study.
- **Case Study:** `/works/voxitec`
- **Preview:** https://voxitec.com/

### 2. Wheelstock

- **Description:** Discover how I developed a complete inventory management system called Wheelstock for a vehicle battery shop retailer. Learn about the business challenges, technical solutions, and key results in this in-depth case study.
- **Case Study:** `/works/wheelstock`
- **Demo:** https://dev-wheelstock.netlify.app/

### 3. Tealeaf consulting

- **Description:** Discover how I developed a complete business website for Tealeaf consulting, a consulting company based in Canada.
- **Case Study:** `/works/tealeaf`
- **Preview:** https://www.tealeafconsult.com/

---

## Section 6 — Contact Me

**Heading:** `Contact Me.`

**Subtext:**

> Leave me a message. I will get back to you as soon as I can.

### Contact Form Fields

| Field                          | Type     | Required | Validation                        |
| ------------------------------ | -------- | -------- | --------------------------------- |
| Your Name                      | text     | Yes      | 1–100 characters                  |
| Email Address                  | email    | Yes      | Valid email, max 320 characters   |
| Your Message                   | textarea | Yes      | 1–1500 characters                 |
| Hidden honeypot (`nameVerify`) | text     | No       | Must remain empty (bot detection) |

**Submit Button:** `Send request`

**Success Message:** "Thank you!" + "Your message has been sent successfully."

### Social Links in Contact Section

Five social platform links (GitHub, LinkedIn, CodePen, HackerRank, LeetCode) — see Social Links table above for URLs.

---

## Footer

```
© [current year] Sachin Athukorala. All rights reserved.
```

With a circular "scroll to top" button centered above the footer text.

---

---

# Case Study: Voxitec Website

## 1. About the Client

- **Company:** Voxitec
- **Industry:** Software Development / IT Services
- **Company Size:** 8 core team members (2 Co-Founders, 1 Founder, 1 PM, 2 UI/UX Designers, 2 Full-stack Developers) + interns
- **Location:** Horana, Sri Lanka (Remote-first)
- **Business Type:** Software development startup offering web development, UI/UX design, mobile app development, AI/ML, and DevOps services
- **Project Duration:** ~8 months (ongoing maintenance)
- **Target Market:** Global businesses seeking custom software solutions

Voxitec is a remote-first software development startup that builds custom digital products for clients worldwide. As a company that sells software development services, their own website needed to be a powerful lead generation tool, portfolio showcase, and recruitment platform - all while demonstrating their technical capabilities firsthand.

---

## 2. Business Challenge

1. **No Centralized Digital Presence** - As a young startup, Voxitec lacked a professional website to establish credibility and showcase their work to potential clients.
2. **Manual Lead Management** - Inquiries and job applications came through email and social media DMs, with no structured pipeline for tracking or responding.
3. **Recruitment Bottleneck** - The company was growing and needed a careers page with job listings and an application system to attract talent without manual email processing.
4. **Content Marketing Gap** - There was no blog or RSS feed to publish technical content, which limited SEO visibility and thought leadership in the competitive software development market.
5. **No Portfolio Showcase** - Previous client work had no central home, making it difficult to convince prospects during sales conversations.

---

## 3. Challenges Faced

- **Animation Performance at Scale** - Heavy GSAP animations (typewriter effects, magnetic hover, scroll-triggered reveals, custom cursor sprite animations) required careful optimization to maintain 60fps across devices. Dynamic imports and `force3D` GPU acceleration were used to mitigate jank.
- **Strapi CMS Integration Complexity** - The headless CMS powers blog articles, job listings, banner announcements, and contact form submissions. Building a resilient fetch layer with abort controllers and error handling was non-trivial, especially handling Strapi's population and filtering query syntax.
- **Form Security and Validation** - Contact, job application, and newsletter forms needed server-side validation (Zod), bot protection (honeypot fields), XSS sanitization (DOMPurify), and dual-email notification flow (admin alert + auto-reply via Brevo API). Coordinating all of these securely with `next-safe-action` required careful middleware design.
- **Smooth Scroll + Animation Integration** - Integrating Lenis smooth scroll with GSAP's ScrollTrigger required a custom `ScrollProvider` context that synchronizes scroll positions and pauses Lenis during navigation menu interactions.
- **Responsive Design Fidelity** - Pixel-perfect Figma designs with complex animations needed to adapt across devices. The WheelStock case study hero, for example, uses a fixed 1920px design frame with JavaScript-based scale factor recalculation on resize.
- **Several changes to designs** - The designs were changed several times during the development process. So I had to make several changes to the codebase to accommodate the design changes.
- **Lots of design ideas** - The client had many design ideas for the website. So I had to filter out the best possible design ideas that aligns with the client's brand and implement them in the codebase.

---

## 4. Personas

### Primary User - Potential Client

- Decision-makers (founders, CTOs, product managers) evaluating Voxitec for their software development needs
- Goals: Assess technical capability, review past work, understand services, and initiate contact
- Pain points: Need quick access to portfolio, clear service descriptions, and trust signals (testimonials, case studies)
- System usage: Visits services page, browses portfolio/blog, reads testimonials, submits contact form

### Primary User - Job Seeker

- Developers, designers, and interns looking for career opportunities at a growing tech startup
- Goals: Find open positions, understand company culture, submit applications with CV
- Pain points: Wants transparency on job requirements, company values, and team composition
- System usage: Browses careers page, reads team testimonials, applies with CV upload

### Secondary User - Internal Admin (Voxitec Team)

- Company founders and project manager managing site content via Strapi CMS
- Responsibilities: Publish blog posts, manage job listings, respond to contact inquiries
- System interactions: Logs into Strapi admin panel, pushes updates to the live site

---

## 5. System Overview

### 5.1 Architecture

- **Frontend:** Next.js 16 App Router (React 19, TypeScript, Tailwind CSS v4) hosted on Vercel
- **Backend/API:** Next.js Server Actions + API routes for form handling; RSS feed generation
- **CMS:** Strapi headless CMS (hosted at `admin.voxitec.com`) serving RESTful API for blog, jobs, banner announcements, and contact data
- **Email:** Brevo (Sendinblue) API v3 for transactional email (contact auto-reply, admin notifications, newsletter subscriptions)
- **Analytics:** Vercel Speed Insights + Google Tag Manager
- **External Services:** Cloudinary (image CDN), Google Tag Manager
- **Domain:** voxitec.com (production), Vercel deployment

### 5.2 Designs

A dark-first UI design system was created with a cyan/blue accent palette (`#00c2ff` primary). The design emphasizes motion and interactivity — every element from navigation links to buttons has animated hover states (flip, fill, magnetic effects). The layout uses a custom `Biotif` typeface across weights 400/500/600. Wireframes and responsive mockups were created in Figma, covering 10+ page types (Home, Services, Blog, Careers, Contact, FAQ, Case Studies, Mission, Privacy Policy, Terms of Service). The design prioritizes:

- **Dark-mode** - toggle between dark mode and light mode
- **Motion-driven** - GSAP animations throughout (text reveals, scroll-triggered transitions, custom cursor)
- **Content hierarchy** - clear sectioning with labels, dividers, and consistent spacing
- **Mobile responsive** - custom Tailwind breakpoints from `2xs` to `5xl`

### 5.3 Technologies Used

| Component       | Technology                                                       |
| --------------- | ---------------------------------------------------------------- |
| Framework       | Next.js 16 (App Router)                                          |
| Language        | TypeScript 5 (strict)                                            |
| Styling         | Tailwind CSS v4 + ITCSS-structured CSS                           |
| Animation       | GSAP 3.14 (ScrollTrigger), Lenis 1.3 (smooth scroll), Split-Type |
| CMS             | Strapi (headless CMS, REST API)                                  |
| Database (CMS)  | PostgreSQL (managed by Strapi hosting)                           |
| Forms           | React Hook Form 7.51 + Zod 3.22                                  |
| Server Actions  | next-safe-action 8.4                                             |
| Email           | Brevo (Sendinblue) API v3                                        |
| Image CDN       | Cloudinary                                                       |
| Icons           | react-icons                                                      |
| Date Handling   | dayjs                                                            |
| Sanitization    | isomorphic-dompurify                                             |
| SEO             | JSON-LD, Open Graph, Twitter Cards, xml sitemap, RSS             |
| Analytics       | Vercel Speed Insights, Google Tag Manager                        |
| Hosting         | Vercel                                                           |
| Package Manager | pnpm                                                             |
| Linting         | ESLint 9 (flat config), Prettier, Husky, lint-staged             |

### 5.4 Features

- **Animated Home Page** - GSAP-driven typewriter hero, scroll-triggered reveals, video background, client testimonial carousel, and animated service/industry cards
- **Services Showcase** - 5 core service areas (Web, UI/UX, Mobile, AI/ML, DevOps) displayed with technology logos and interactive card layouts
- **Full Blog CMS** - Article listing with tag filtering, search, pagination, individual article pages, related posts, newsletter signup, and RSS feeds (XML + Atom)
- **Careers Portal** - Job listings with search/filter by type/location, individual job pages, and application form with CV upload via Strapi
- **Smart Contact System** - Multi-field form with service-type selection, deadline date, file upload, server-side Zod validation, honeypot bot detection, and dual-email notification flow (admin + auto-reply)
- **Portfolio/Case Studies** - Dynamic case study pages with rich narrative sections, animated stats counters, and testimonial cards
- **Dark/Light Theme** - System-persisted theme toggle with full support across all pages
- **Smooth Scrolling** - Lenis-powered smooth scroll integrated with GSAP ScrollTrigger animations
- **SEO Optimization** - JSON-LD structured data, dynamic sitemaps, canonical URLs, Open Graph + Twitter Cards, and accessibility-friendly markup
- **GDPR Compliance** - Cookie consent banner and privacy policy page
- **PWA Ready** - Web App Manifest with maskable icons and theme color

---

## 6. Results and Benefits

- **Single Source of Truth** - All dynamic content (blog, jobs, contact submissions, announcements) centralized in Strapi, replacing scattered email and social media management.
- **Automated Lead Pipeline** - Contact form submissions now trigger structured notifications to the team and personalized auto-replies to prospects via Brevo API.
- **Talent Acquisition Channel** - The careers section with CV upload and Strapi-backed job listings created a structured application pipeline, reducing manual recruitment overhead.
- **SEO & Organic Reach** - Blog with RSS feeds, structured data (JSON-LD), and dynamic sitemaps positioned the site for organic discovery in a competitive software services market.
- **Performance Optimization** - Dynamic imports for heavy components, `next/font` optimization, and image CDN (Cloudinary) resulted in fast load times as measured by Vercel Speed Insights.
- **First Impressions & Trust** - Rich animations, client testimonials, and detailed case studies (WheelStock) established credibility that directly supports sales conversations.
- **Scalable CMS Workflow** - Non-technical team members can publish blog posts, update job listings, manage announcements, and review contact submissions through the Strapi admin panel without developer intervention.

---

## 7. Lessons Learned

- **Animation Libraries Add Complexity** - GSAP + Lenis integration required a dedicated `ScrollProvider` context. For future projects, evaluating Framer Motion or native CSS animations for simpler sites could reduce maintenance overhead.
- **Strapi Query Syntax Is Opaque** - Strapi's REST API population and filtering syntax is powerful but poorly documented. Building a robust `lib/api.ts` abstraction layer early in the project saved significant debugging time.
- **Form Security Must Be Layered** - Combining Zod validation with honeypot fields, DOMPurify sanitization, and rate-limiting (via `next-safe-action` middleware) gave confidence that form endpoints were production-ready.
- **Type Safety Across the Stack** - Using `next-safe-action` with shared Zod schemas between client and server eliminated an entire category of bugs related to form data shape mismatches.
- **Mobile Animation Fidelity Is Hard** - Complex GSAP timelines and smooth scrolling behave differently on mobile Safari. Early testing on real devices (not just emulators) would have caught issues sooner.
- **Husky + lint-staged Setup** - Automating linting and formatting on every commit prevented drift and kept the codebase consistently clean across 192+ commits.

---

## 8. Project Goals

| Goal                                                              | Status   |
| ----------------------------------------------------------------- | -------- |
| Establish professional digital presence for a software startup    | Achieved |
| Create a structured lead generation pipeline                      | Achieved |
| Build a recruitment portal with CV upload                         | Achieved |
| Launch a blog with RSS for SEO and content marketing              | Achieved |
| Showcase portfolio with rich case study pages                     | Achieved |
| Demonstrate technical capability through site itself (dogfooding) | Achieved |
| Maintain a scalable CMS for non-technical content editors         | Achieved |

---

## 9. Development Process

The project followed an agile-inspired workflow using:

- **Git-based collaboration** - Feature branches (`main`, `nextjs-16`, `case-study`) with 192+ commits over ~8 months
- **Automated code quality** - Husky pre-commit hooks running ESLint + Prettier via lint-staged on every commit
- **Incremental delivery** - Pages and features shipped iteratively: core structure → animations → blog → careers → forms → CMS integration → case studies
- **Design-to-code handoff** - Figma designs translated into pixel-perfect React components with custom GSAP animation timelines
- **Vercel deployment** - Continuous preview deployments for staging review before production releases

---

## 10. Performance Optimizations

- **Dynamic Imports** - Heavy layout components (Footer, MouseFollow, AcceptCookies, Toaster) loaded lazily via `next/dynamic` to reduce initial bundle size
- **GPU Acceleration** - GSAP animations use `force3D: true` for hardware-accelerated transforms
- **Image Optimization** - All images served through Cloudinary CDN with Next.js Image component for automatic format negotiation and lazy loading
- **Font Optimization** - Custom Biotif font served locally with `next/font/local` to eliminate external font request overhead
- **Bundle Management** - Heavy dependencies (uuid, floating-ui, lottie) removed during optimization passes to reduce JavaScript payload
- **AbortController** - API fetch calls use AbortController to cancel in-flight requests when components unmount

---

## 11. Security Measures

- **Bot Protection** - Honeypot fields (`nameVerify`) on all forms trap automated submissions without CAPTCHA friction
- **XSS Sanitization** - All user-submitted text sanitized through isomorphic-dompurify before storage or email transmission
- **Type-Safe Validation** - Zod schemas enforce strict shape and type requirements on all form submissions server-side via `next-safe-action`
- **Form Rate Limiting** - Server actions include rate-limiting patterns to prevent form abuse
- **HTTPS Everywhere** - All traffic served over HTTPS via Vercel's default infrastructure
- **CSRF Protection** - Next.js Server Actions include built-in CSRF protection

---

## 12. Future Improvements

- **Automated Testing** - Implement unit tests (Vitest/Jest), integration tests, and E2E tests (Playwright) — currently the test suite is a placeholder
- **CI/CD Pipeline** - Add GitHub Actions for automated linting, type-checking, testing, and deployment verification
- **Multi-language Support** - Internationalization (i18n) to serve content in additional languages
- **Enhanced Analytics** - Deeper event tracking and conversion funnel analysis beyond current GTM setup
- **Advanced Search** - Full-text search across blog, services, and case studies
- **Case Study Template System** - Convert the WheelStock case study into a reusable, CMS-backed template for adding future portfolio pieces without developer involvement

---

---

# Case Study: Wheelstock

## 1. About the Client

- **Client:** Global Wheels International (Pvt) Ltd
- **Company:** Voxitec (Software Development Startup)
- **Location:** Sri Lanka
- **Industry:** Automotive Parts & Vehicle Battery Wholesale Distribution
- **Company Size:** Small-to-medium enterprise
- **Business Type:** Multi-store vehicle battery and accessories retailer with external sales representatives
- **Project Duration:** ~6 months (ongoing maintenance)
- **Target Market:** B2B dealers and B2C retail customers across Sri Lanka

This project was developed for a client, on behalf of **Voxitec** (a remote-first software development startup) to meet the complex inventory and POS requirements of their client. The end client operates multiple physical retail stores and manages a network of field-based sales representatives who sell to dealers. Their inventory spans both new and used vehicle batteries and automotive parts, sold in both unit quantities and loose/split measures (e.g., by meter or kilogram). The business handles the full lifecycle from supplier purchase orders through to retail sales, dealer sales, credit tracking, returns, complaints, and comprehensive reporting.

---

## 2. Business Challenge

1. **Fragmented Operations** - Inventory tracking, sales recording, and financial data were spread across manual ledgers and disjointed spreadsheets, making it difficult to get a unified view of the business.
2. **No Real-Time Stock Visibility** - Staff across multiple stores could not see current stock levels in real time, leading to overselling, stockouts, and delayed customer fulfilment.
3. **Complex Sales Workflows** - The business needed to support shop sales (retail), rep sales (dealer/field), credit sales with partial payment tracking, loose-item selling, and returned cheques - none of which were handled by off-the-shelf software.
4. **Audit & Compliance Gaps** - Stock adjustments, transfers, and inventory movements were not tracked with proper audit trails, making loss prevention and reconciliation difficult.
5. **Manual Reporting** - Generating sales reports, inventory snapshots, and performance metrics required hours of manual spreadsheet work each week.

---

## 3. Challenges Faced

- **Multi-Store Data Architecture** - Designing a Firestore data model that could efficiently track per-store stock levels, transfers between stores, and rep assignments while maintaining consistent inventory counts across the entire system.
- **Transactional Integrity Without a Relational Database** - Business-critical operations (sales, stock adjustments, transfers) needed atomic multi-document writes. This was solved by routing all critical writes through Firebase Cloud Functions using Firestore transactions, preventing race conditions and partial updates.
- **Loose/Partial Quantity Tracking** - Supporting items sold by length, weight, or volume (e.g., selling 2.5 meters from a 50-meter roll) required a separate loose-quantity tracking system alongside standard unit counts, including automatic conversion logic.
- **Role-Based Security Across Three Layers** - Implementing consistent access control across the Next.js UI (sidebar visibility), server actions (session cookie verification), and Cloud Functions (custom claims checks) required careful coordination to avoid privilege escalation.
- **Sequential Reference Numbering** - All documents (purchase orders, sales, receipts, etc.) needed auto-generated sequential references (e.g., `SS-1024`, `PO-567`) that could not have gaps or duplicates, requiring a Firestore counter document pattern with transaction-based increment.
- **Migration from Legacy Systems** - The presence of data migration API endpoints suggests existing data needed to be migrated from legacy spreadsheets or an earlier system into the new Firestore schema.

---

## 4. Personas

### Primary User - Store Staff / Cashier

- Processes retail shop sales and handles customer walk-ins
- Records new and used item sales, accepts cash/cheque payments
- Needs fast, intuitive point-of-sale workflows and instant stock verification
- Accesses the system via desktop browser at the store counter

### Primary User - Sales Representative (Rep)

- External field agent selling to dealers
- Receives stock issued from stores, sells to dealers, returns unsold stock
- Needs mobile-friendly access to view assigned stock and record sales

### Secondary User - Store Manager

- Oversees stock levels, initiates transfers between stores, and manages purchase orders
- Reviews stock adjustment requests and investigates discrepancies
- Generates sales and inventory reports for their store

### Secondary User - Admin / Operations Manager

- Manages users, roles, and system-wide settings (brands, categories, companies)
- Reviews system-wide reports, stock snapshots, and notification alerts
- Handles customer/dealer complaints and returned cheques

### Tertiary User - Super Admin

- Full system access including user management for all admins
- Responsible for system configuration and troubleshooting
- Can bypass most operational restrictions

---

## 5. System Overview

### 5.1 Architecture

A three-tier architecture:

- **Presentation Layer** - Next.js 15 App Router with React Server Components for initial page loads and Client Components for interactive forms, tables, and real-time updates. Styled with Tailwind CSS 4 and Radix UI primitives.
- **Application Layer** - Dual data access paths:
  - **Server Actions** (Next.js) for reads, reference data CRUD, and auth operations via Firebase Admin SDK
  - **Cloud Functions v2** (Node 22, callable HTTPS) for all business-critical writes using Firestore transactions
- **Data Layer** - Firebase Firestore (NoSQL) as the primary database, Firebase Authentication for identity, and session cookies for server-side auth verification.

Data flows: Client React Query hooks read from Firestore directly for dynamic data. For writes that affect inventory or financial records, the client invokes a callable Cloud Function, which validates input via Zod, executes a multi-document Firestore transaction, and returns the result.

### 5.2 Designs

The UI follows a dashboard layout with a collapsible sidebar navigation, a top header bar with user/profile controls, and a main content area. Design priorities included:

- **Role-adaptive navigation** - Sidebar links are filtered based on the user's role, hiding admin-only sections from staff
- **Data table heavy** - Most entity views use TanStack React Table with sorting, filtering, search, and CSV/Excel export
- **Form-driven workflows** - Create/edit forms use React Hook Form with Zod validation, consistent input field components, and sanitization before submission
- **Dark/light mode** - Full theme support via `next-themes` with Tailwind CSS dark variants

Responsive design considerations include mobile detection middleware and drawer components for smaller screens.

### 5.3 Technologies Used

| Component             | Technology                                       |
| --------------------- | ------------------------------------------------ |
| Frontend Framework    | Next.js 15 (App Router), React 19                |
| Language              | TypeScript (strict mode)                         |
| Styling               | Tailwind CSS 4, Radix UI, shadcn/ui              |
| State & Data Fetching | TanStack Query                                   |
| Forms & Validation    | React Hook Form, Zod                             |
| Data Tables           | TanStack Table                                   |
| Charts                | Recharts                                         |
| Database              | Firebase Firestore (NoSQL)                       |
| Authentication        | Firebase Auth (email/password + session cookies) |
| Backend Logic         | Firebase Cloud Functions v2                      |
| Hosting               | Vercel (frontend)                                |
| Infrastructure        | Firebase (Firestore, Auth, Functions)            |
| Export/Print          | SheetJS (xlsx), react-to-print                   |
| Icons                 | lucide-react                                     |
| UI Utilities          | class-variance-authority, clsx, tailwind-merge   |

### 5.4 Features

- **Multi-Store Inventory Management** - Track stock levels (units and loose quantities) across multiple physical store locations with per-store views and system-wide aggregate views
- **New & Used Item Catalog** - Separate catalogs for new and used/imported items with brand, category, pricing, warranty, and selling-type (unit or loose) classification
- **Purchase Order Management** - Record supplier purchases with item-level pricing, discounts, invoicing, and optional automatic stock replenishment
- **Stock Adjustments & Transfers** - Audit-trailed stock corrections with reason tracking and inter-store transfers with automatic dual-ledger entries (transfer out / transfer in)
- **Rep Stock Management** - Issue stock to field sales representatives and process returns from reps with full traceability
- **Shop Sales (Point of Sale)** - Record retail sales with cash/credit payment, discounts, support for both unit and loose items, and used item sales
- **Rep Sales (Dealer Sales)** - Record external sales representative transactions with dealer linkage and credit tracking
- **Receipt & Payment Tracking** - Comprehensive payment recording with cash/cheque methods, overpayment handling, and payment status tracking (pending, partial, fully paid, cancelled)
- **Returned Cheque Management** - Track bounced cheques linked to receipts with recovery payment status
- **Customer & Dealer Complaints** - Warranty and fault complaint management with status tracking (pending, resolved, cancelled)
- **Returns Processing** - Handle customer and dealer returns with automatic stock re-addition and refund/credit processing
- **Stock Snapshots** - Point-in-time inventory snapshots with total-value calculation, category/brand summaries, and period-over-period comparison
- **Real-Time Low Stock Notifications** - Automated alerts when stock falls below minimum thresholds, with role-based visibility and 24-hour deduplication
- **Role-Based Access Control** - Three-tier permission model (staff, admin, super_admin) enforced at UI, server action, Cloud Function, and Firestore rule levels
- **Reporting Suite** - Shop sales, rep sales, inventory, stock changes, purchase history, complaints, returns, receipts, and returned cheque reports with export to Excel/CSV
- **User Management** - Admin panel for creating, editing, disabling, and deleting users with role assignment
- **Company Settings** - Configurable business name, contact details, address, and logo
- **Admin Dashboard** - Summary metrics, daily sales/purchase trends (charts), top-performing items, and cash-flow visualization

---

## 6. Results and Benefits

- **Operational Efficiency** - Automated stock tracking eliminated manual ledger updates, reducing daily inventory reconciliation time for store managers.
- **Real-Time Visibility** - Stock levels across all stores and with field reps became visible instantly, reducing overselling incidents and enabling informed transfer decisions.
- **Audit Trail Integrity** - All inventory movements (adjustments, transfers, sales, returns) are now recorded through transactional Cloud Functions with full audit data, making loss prevention and discrepancy investigation straightforward.
- **Scalable Reporting** - Pre-built reports with one-click export replaced hours of manual spreadsheet work, giving management faster access to business performance data.
- **Unified Platform** - A single system now handles purchase orders, retail sales, dealer sales, credit tracking, complaints, returns, and notifications - replacing multiple disjointed tools and spreadsheets.
- **Role-Appropriate Access** - Staff use focused operational interfaces while admins get full management capabilities, reducing training time and preventing unauthorized operations.

---

## 7. Lessons Learned

- **Cloud Functions as a Transactional Guarantee Layer** - Routing all financially and inventory-sensitive writes through callable Cloud Functions with Firestore transactions was critical for data integrity. This pattern, while adding some latency versus direct client writes, prevented partial failures and race conditions that would have been difficult to debug.
- **Counter Document Pattern for Sequential IDs** - Using Firestore transaction-based counters for auto-incrementing reference numbers was a robust approach, but counter contention at very high write volumes should be monitored.
- **Server Actions vs. Client Hooks** - The hybrid approach of using server actions for admin-heavy operations and client React Query for dynamic user-facing data worked well, but the dual-codebase nature (Next.js server actions + Cloud Functions) required clear conventions about which path to use for each operation.
- **Firestore Schema Design for Multi-Store Data** - Storing stock as subcollections under store documents proved flexible for per-store queries but required careful composite indexing for cross-store aggregate queries.
- **Zod Schema Duplication** - Zod schemas are defined in both the client and Cloud Functions, creating a maintenance burden. A shared package would reduce drift.

---

## 8. Development Process

The project was executed in collaboration with **Voxitec's** development and design team, following an agile-inspired iterative approach. Core inventory features were prioritized first to replace the most painful manual processes, followed by sales workflows, then reporting and admin features. Regular feedback cycles between the Voxitec team and the end client ensured the system matched real-world operational workflows.

---

## 9. Performance Optimizations

- Firestore composite indexes optimized for the most common query patterns across entities
- React Query caching with appropriate stale times to minimize Firestore reads
- Server-side data fetching for initial page loads reducing client-side data transfer
- Lazy loading of non-critical UI components and data tables
- Deferred loading of large list pages using pagination and search-based filtering

---

## 10. Security Measures

- **Authentication** - Firebase Auth with email/password, session cookies (HTTP-only, secure, SameSite=Strict) for server-side auth
- **Role-Based Access** - Custom claims (`super_admin`, `admin`, `staff`) enforced at UI, server action, Cloud Function, and Firestore security rule levels
- **Input Sanitization** - All user inputs sanitized via `isomorphic-dompurify` before processing
- **Write Path Restriction** - Critical collections (stock, sales, adjustments, transfers, receipts) are client-write-protected in Firestore rules; only Cloud Functions can modify them
- **Rate Limiting** - Rate limiting for form and API endpoints

---

## 11. Future Improvements

- **Mobile application** - Native or PWA for field sales representatives to record sales and check stock on the go
- **Barcode/QR scanning** - Streamline item lookup and stocktaking at store level
- **Supplier portal** - Allow suppliers to view purchase orders and submit invoices digitally
- **Payment gateway integration** - Enable online payments for credit sales
- **Predictive inventory** - Use historical sales data to suggest reorder quantities and timing
- **WhatsApp/email notifications** - Extend notification delivery beyond in-app alerts
- **Shared Zod schema package** - Consolidate client and Cloud Function validation schemas into a shared package to prevent drift
- **Full text search** - Add full text search to the data tables using Algolia or Typesense

---

---

# Case Study: Tealeaf Consulting

## 1. About the Client

- **Client:** Tealeaf Consulting
- **Company:** EN2H (Software Startup)
- **Role:** Part-time Developer
- **Industry:** Financial Advisory / Consulting
- **Company Size:** Boutique firm (founded by Angela Sweeney)
- **Location:** Remote / North America
- **Business Type:** Strategic financial advisory for venture-backed startup founders
- **Project Duration:** ~8 weeks
- **Target Market:** Founders and decision-makers at venture-backed startups in SaaS, biotech, fintech, and emerging technologies

This project was developed for Tealeaf Consulting on behalf of **EN2H** (a software startup), where I worked as a part-time developer. Tealeaf Consulting provides fractional CFO, financial controller, and bookkeeping services to startups looking to scale with intention. The founder brings 20+ years of experience, having helped scale 14+ startups and facilitated 16+ M&A transactions.

---

## 2. Business Challenge

Tealeaf Consulting's existing online presence did not reflect the caliber of its strategic advisory services. The challenges were:

1. **Outdated brand perception** - The previous website lacked the premium design expected by venture-backed founders evaluating financial partners.
2. **Low engagement** - Static content and poor mobile experience led to high bounce rates and minimal discovery call bookings.
3. **Undifferentiated positioning** - Competitor financial advisory firms all looked alike; Tealeaf's unique "scale with intention" philosophy was not clearly communicated.
4. **No lead generation mechanism** - The site had no clear calls to action or streamlined path for potential clients to book discovery calls.
5. **Poor storytelling** - The founder's impressive track record (14+ startups, $100M+ capital raised) was buried rather than featured as a core trust signal.

The firm needed a digital presence that would command the attention of busy founders and convert that attention into qualified leads — all while conveying strategic sophistication and operational competence.

---

## 3. Development Process

The project followed an agile methodology tailored for a high-fidelity marketing site:

- **Phase 1: Discovery & Wireframing** - Defining the narrative arc and user journey. Establishing the core "conversion funnel" for discovery calls.
- **Phase 2: Visual System** - Creating a component library focused on high-performance animation constraints, specifically targeting GSAP usage.
- **Phase 3: Development & Iteration** - Integrating GSAP ScrollSmoother and migrating from Vite to Next.js while maintaining strict performance budgets.
- **Phase 4: QA & Optimization** - Cross-device testing for touch/scroll behavior, video loading optimizations, and final SEO/metadata implementation.

---

## 4. Challenges Faced

- **Animation-Heavy Performance** - The design called for rich GSAP animations (ScrollSmoother, ScrollTrigger pinning, SVG morphing, parallax) across a single-page layout. Balancing cinematic motion with smooth 60fps performance (especially on the MorphSVG blob background) required aggressive GPU acceleration and careful optimization.
- **Mobile Responsiveness for Complex Layouts** - The service cards section uses a desktop-specific pin-and-stack scroll animation that had to gracefully degrade into a standard card layout on mobile. The accordion-style testimonials also required two entirely different interaction patterns depending on viewport size.
- **ScrollSmoother Integration** - Integrating GSAP ScrollSmoother (which intercepts native scrolling) with Next.js App Router navigation required careful handling to prevent hash-link scrolling from conflicting with the smooth scroll container. Custom `scrollTo` logic was needed.
- **Video Hero Performance** - The full-screen background video (hero.mp4) had to load instantly on page entry without layout shift or jank, while also respecting user data preferences and device capabilities.
- **Migration from Vite to Next.js** - The project was migrated mid-development from a Vite/React SPA to Next.js 16 App Router. This required reworking routing, navigation, metadata/SEO patterns, and ensuring all GSAP integrations remained stable under React 19's strict mode and server/client component boundaries.
- **SplitType Text Animation Timing** - Character-level text reveals using SplitType had to synchronize perfectly with ScrollTrigger and ScrollSmoother to avoid visual glitches during fast scrolling.

---

## 5. Personas

### Primary User - Startup Founder (CEO)

- **Description:** Founder or co-founder of a venture-backed startup, typically series Seed to Series B. Time-poor, decision-fatigued, evaluating multiple vendor partners.
- **Goals:** Find a trusted financial advisor who understands startup dynamics. Quickly assess credibility. Book a discovery call with minimal friction.
- **Pain Points:** Frustrated with generic accounting firms that don't understand venture-backed growth. Needs strategic insight, not just bookkeeping.
- **System Usage Behavior:** Scans the hero section, scrolls through pain points to validate relevance, reads founder credentials, then books a call. Spends under 90 seconds deciding whether to engage.

### Secondary User - Operations/Finance Lead

- **Description:** Head of Finance, COO, or fractional CFO evaluating Tealeaf as a complement to their own team.
- **Goals:** Understand the specific service tiers (Foundation, Growth, Strategic). Evaluate technical competence in financial operations.
- **System Interactions:** Dives deep into the three service pillars, reviews the stats counters, may return multiple times before initiating contact.

### Tertiary User - Investor / Board Member

- **Description:** Angel investor or board member who recommends Tealeaf to portfolio companies.
- **Goals:** Quickly validate Tealeaf as a credible recommendation. Access contact information and share the site with founders.
- **System Interactions:** Brief visit — checks credibility signals (stats, testimonials, founder bio), copies email, and forwards.

---

## 6. System Overview

### 6.1 Architecture

A single-page Next.js application served via Vercel's edge network. The frontend renders static content with client-side GSAP animations. No backend API or database exists. External integrations include Calendly (booking), mailto (email), and LinkedIn. The architecture is: Browser ← Vercel CDN ← Next.js Static Export ← Build-time compiled React components with embedded data (testimonials, service content).

### 6.2 Designs

A premium, conversion-focused design was created with a sophisticated navy-and-orange color palette. The visual hierarchy guides visitors from emotional resonance (pain points) through credibility (stats, testimonials) to action (CTA). Key design decisions:

- **Dark/light contrast rhythm** - Alternating between brand-cream and brand-dark sections creates visual pacing and emphasizes key content zones.
- **Cinematic hero** - Fullscreen video background with gradient overlay immediately establishes production quality and brand atmosphere.
- **Typographic hierarchy** - Playfair Display serif for headlines (premium, authoritative) paired with Manrope sans-serif for body text (clean, modern).
- **Animated storytelling** - Morphing SVG backgrounds, scroll-driven reveals, and a grayscale-to-color founder photo transform passive browsing into an engaging narrative experience.
- **Conversion-centric CTAs** - Strategically placed "Book a discovery call" buttons with the brand-accent orange draw attention at decision moments throughout the scroll journey.

### 6.3 Technologies Used

| Component       | Technology                                                |
| --------------- | --------------------------------------------------------- |
| Framework       | Next.js 16 (App Router)                                   |
| UI Library      | React 19                                                  |
| Language        | TypeScript (strict mode)                                  |
| Styling         | Tailwind CSS v4 with custom theme                         |
| Animation       | GSAP 3.14 (ScrollTrigger, ScrollSmoother, MorphSVGPlugin) |
| Text Animation  | Split-Type                                                |
| Icons           | Lucide React                                              |
| Hosting         | Vercel                                                    |
| Class Utilities | tailwind-merge                                            |
| Linting         | ESLint 9, Prettier, Husky                                 |

### 6.4 Features

- **Cinematic Splash Screen** - Full-screen logo reveal animation on initial visit sets a premium tone before transitioning into the main page.
- **Scroll-Driven Narrative** - GSAP ScrollSmoother provides buttery smooth scrolling while ScrollTrigger orchestrates section reveals, text animations, and the service card stacking effect based on scroll position.
- **Three-Tier Service Showcase** - Foundation Building, Growth Operations, and Strategic Advisory are presented as "strategic pillars" with a desktop pin-and-stack scroll mechanic that visually reinforces the progression from operational to strategic.
- **Credibility Dashboard** - Animated stats counters (14+ startups, $100M+ raised, 16+ M&A, 20+ years) with a grayscale-to-color founder photo reveal build trust through visual storytelling.
- **Responsive Testimonials** - Accordion-style on desktop (multiple open), expandable cards on mobile — social proof that adapts to the device.
- **Conversion-Optimized CTAs** - Multiple touchpoints throughout the scroll journey funnel visitors toward booking a Calendly discovery call, with a persistent navbar CTA.
- **SEO & Structured Data** - Full Open Graph, Twitter Card, and JSON-LD structured data (Organization, ProfessionalService, WebSite, Reviews) for rich search results.

---

## 7. Results and Benefits

- **Modern Brand Positioning** - The site now reflects the premium, strategic nature of Tealeaf's services, differentiating it from generic accounting firms.
- **Improved Engagement** - Smooth scroll animations and narrative pacing keep visitors engaged longer, increasing the likelihood of conversion.
- **Clear Service Differentiation** - The three-tier model (Foundation → Growth → Strategic) is immediately understandable, helping prospects self-qualify.
- **Streamlined Lead Generation** - Strategically placed Calendly CTAs reduce friction between interest and booking a discovery call.
- **Mobile-Optimized Experience** - Responsive design with tailored interaction patterns ensures the site performs across devices without compromising the brand experience.
- **Future-Proof Architecture** - Next.js 16 with strict TypeScript provides a solid foundation for future content additions without technical debt.

---

## 8. Lessons Learned

- **Performance budgeting for animation** - GSAP animations must be carefully performance-budgeted. The MorphSVG blob required desktop-only rendering to maintain 60fps on mid-tier devices. Future projects should establish mobile performance budgets earlier.
- **ScrollSmoother + App Router** - Integrating a custom scroll engine with Next.js App Router requires explicit handling for hash navigation and route changes. A ScrollTrigger refresh strategy on route change is essential.
- **Component-level 'use client' discipline** - During the Vite-to-Next.js migration, clearly delineating server and client boundaries early would have saved refactoring time. Every animated component needs `'use client'`, which limits server-side rendering for those sections.
- **Video as hero background** - Full-screen video creates a powerful first impression but requires careful preloading and fallback strategies. Autoplay policies and data-saver preferences must be accounted for.
- **Static site simplicity** - Choosing a static frontend (no backend/database) kept the project scope manageable and deployment trivial. Not every project needs a CMS — for a marketing site with stable content, static rendering is ideal.

---

## 9. Project Goals

1. **Establish premium brand positioning** that differentiates Tealeaf from generic financial advisory firms.
2. **Communicate the "scale with intention" philosophy** through visual storytelling rather than text-heavy explanations.
3. **Drive discovery call bookings** as the primary conversion metric.
4. **Build immediate credibility** through prominent display of founder credentials, stats, and testimonials.
5. **Deliver a cinematic browsing experience** that reflects the strategic sophistication of the services offered.

---

## 10. Performance Optimizations

- **GPU acceleration** - `force3D: true`, `translate3d(0,0,0)`, `will-change: transform` applied to all animated elements
- **Conditional rendering** - Heavy background components (MorphSVG blob, parallax shapes) are desktop-only, reducing mobile memory pressure
- **ScrollTrigger tuning** - `fastScrollEnd: true`, `anticipatePin: 1`, `invalidateOnRefresh` for smooth interaction during rapid scrolling
- **Animation cleanup** - `useGSAP` hooks ensure all timelines and ScrollTrigger instances are properly killed on unmount
- **Debounced refresh** - `debouncedScrollTriggerRefresh` prevents layout thrashing during resize events
- **SmoothSmoother touch handling** - `smoothTouch: 0` disables smooth scrolling on touch devices where it causes friction

---

## 11. Future Improvements

- **Blog/Resources section** - Add a content hub for financial strategy articles to improve SEO and nurture leads
- **Case study page** - Detailed client success stories with measurable outcomes (fundraising totals, operational savings)
- **Service comparison tool** - Interactive quiz or matrix helping founders identify which service tier fits their current stage
- **Newsletter signup** - Build an email list for ongoing lead nurturing
- **Analytics integration** - Deeper event tracking (scroll depth, CTA clicks, video engagement) to optimize conversion funnel
