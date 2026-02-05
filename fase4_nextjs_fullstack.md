# Kurikulum Belajar Web Development: Fase 4
## Hari 301-400: Next.js Full-Stack Development

---

## Minggu 43: Next.js Fundamentals

### Hari 301: Introduction to Next.js
* Apa itu Next.js dan keunggulannya
* Server-Side Rendering (SSR) vs Client-Side Rendering (CSR)
* Static Site Generation (SSG)
* Next.js vs Create React App
* Installation & Setup

**Project terkait**: First Next.js App
- Create Next.js app (npx create-next-app)
- Explore project structure
- Understanding pages directory
- Run development server
- Build & production mode
- Compare dengan React app
- Hot Module Replacement demo

### Hari 302: Pages & Routing
* File-based routing
* Pages directory structure
* Dynamic routes
* Nested routes
* Index routes

**Project terkait**: Multi-Page Website
- Create pages (home, about, contact, blog)
- Nested routes (/blog/post-1)
- Dynamic routes ([id].js)
- 404 page customization
- Navigation between pages
- Active link styling
- Automatic code splitting

### Hari 303: Link & Navigation
* next/link component
* Programmatic navigation (useRouter)
* Prefetching
* Shallow routing
* Router events

**Project terkait**: Navigation System
- Navigation bar dengan Link
- useRouter hook usage
- Get current route
- Query parameters
- Programmatic navigation
- Back/forward navigation
- Route change events
- Loading states saat navigation

### Hari 304: Static Assets & Metadata
* public folder
* next/image component
* Image optimization
* Head component untuk metadata
* SEO optimization

**Project terkait**: SEO-Optimized Portfolio
- Serve static images
- Image optimization dengan next/image
- Responsive images
- Custom Head per page
- Meta tags (title, description, OG tags)
- Favicon
- Structured data
- sitemap.xml planning

### Hari 305: CSS & Styling in Next.js
* CSS Modules
* Global styles
* Sass support
* CSS-in-JS (styled-jsx)
* Tailwind CSS integration

**Project terkait**: Styled Components Showcase
- CSS Modules usage
- Global styles (_app.js)
- Scoped styles
- Sass installation & usage
- styled-jsx examples
- Tailwind CSS setup
- Component styling comparison

### Hari 306: Layout & Components
* Shared layouts
* Layout component pattern
* _app.js customization
* _document.js
* Component organization

**Project terkait**: Multi-Layout Application
- Create Layout component (header, footer)
- Different layouts untuk different pages
- Nested layouts
- Custom _app.js
- Custom _document.js
- Persistent state across pages
- Shared components

### Hari 307: Review Week 43 & Project
* Review Next.js basics

**Project terkait**: Company Landing Page
- Multiple pages (home, services, portfolio, about, contact)
- Shared layout
- Navigation system
- Image optimization
- SEO metadata per page
- Responsive design
- Tailwind CSS styling
- Contact form (frontend only)
- Smooth scrolling
- Animation

---

## Minggu 44: Data Fetching in Next.js

### Hari 308: getStaticProps (SSG)
* Static Generation concept
* getStaticProps usage
* When to use SSG
* Incremental Static Regeneration (ISR)
* Revalidate option

**Project terkait**: Blog dengan SSG
- Fetch blog posts at build time
- getStaticProps implementation
- Display posts list
- Static page generation
- Build time vs runtime
- ISR dengan revalidate
- Performance benefits

### Hari 309: getStaticPaths (Dynamic SSG)
* Dynamic routes dengan SSG
* getStaticPaths usage
* fallback options (false, true, 'blocking')
* Generating paths dynamically

**Project terkait**: Dynamic Blog Posts
- Blog post detail pages
- getStaticPaths untuk all posts
- getStaticProps dengan params
- Fallback strategies
- 404 handling
- Pre-render all posts
- Build optimization

### Hari 310: getServerSideProps (SSR)
* Server-Side Rendering concept
* getServerSideProps usage
* When to use SSR vs SSG
* Request object access
* Response headers

**Project terkait**: Real-time Dashboard
- Fetch data on every request
- getServerSideProps implementation
- Access request headers
- User-specific data
- Authentication check di server
- Dynamic content
- SEO dengan fresh data

### Hari 311: Client-Side Data Fetching
* SWR library
* useEffect data fetching
* Client-side vs Server-side fetching
* When to use each approach

**Project terkait**: Hybrid Data Fetching App
- SSG untuk initial data
- Client-side untuk updates
- SWR untuk caching & revalidation
- Loading states
- Error handling
- Optimistic updates
- Stale-while-revalidate pattern

### Hari 312: API Routes Introduction
* API routes basics
* Creating API endpoints
* req & res objects
* HTTP methods handling
* API folder structure

**Project terkait**: Simple REST API
- Create API routes (/api/users)
- Handle GET, POST, PUT, DELETE
- JSON responses
- Status codes
- Query parameters
- Request body parsing
- Error handling

### Hari 313: API Routes Advanced
* Dynamic API routes
* Middleware di API routes
* Connecting to database
* Authentication in API routes

**Project terkait**: Full CRUD API
- Dynamic routes (/api/posts/[id])
- Connect to MongoDB
- CRUD operations
- Validation
- Error handling
- Authentication middleware
- Response formatting

### Hari 314: Review Week 44 & Project
* Review data fetching strategies

**Project terkait**: News Website
- Homepage dengan SSG (latest news)
- Category pages dengan SSG + ISR
- Article pages dengan SSG (getStaticPaths)
- Search results dengan CSR (SWR)
- Trending sidebar dengan SSR
- API routes untuk newsletter subscription
- Comments dengan client-side fetching
- Optimized performance
- SEO friendly

---

## Minggu 45: Full-Stack Features

### Hari 315: Environment Variables
* .env.local
* Public vs Private variables
* NEXT_PUBLIC_ prefix
* Different environments

**Project terkait**: Configuration Management
- Setup environment variables
- Database URL
- API keys
- Public variables untuk client
- Environment-specific configs
- .env.example file
- Security best practices

### Hari 316-317: Authentication dengan NextAuth.js
* NextAuth.js introduction
* Providers setup (credentials, Google, GitHub)
* Session management
* Protected pages
* JWT vs Database sessions

**Project terkait**: Authentication System
- Install NextAuth.js
- Credentials provider
- Login page
- Session handling
- useSession hook
- Protected pages (middleware)
- Sign out functionality
- OAuth providers (Google)

### Hari 318: Database Integration
* Prisma ORM introduction
* Schema definition
* Database migrations
* CRUD operations dengan Prisma

**Project terkait**: Database-Backed App
- Setup Prisma
- Define schema (User, Post)
- Run migrations
- Connect API routes ke database
- CRUD operations
- Relations
- Prisma Client usage
- Type safety

### Hari 319: File Upload
* Handling file uploads
* Storing files
* Image upload to cloud (Cloudinary)
* File validation

**Project terkait**: Image Upload System
- File upload form
- API route untuk upload
- Validation (size, type)
- Upload to Cloudinary
- Display uploaded images
- Delete images
- Multiple uploads
- Progress indicator

### Hari 320: Form Handling
* React Hook Form di Next.js
* Server-side validation
* Form submission to API routes
* Error handling

**Project terkait**: Complete Form System
- React Hook Form setup
- Multi-step form
- Client-side validation
- Server-side validation
- API route untuk submission
- Success/error messages
- File uploads dalam form
- Optimistic updates

### Hari 321: Review Week 45 & Project
* Review full-stack features

**Project terkait**: User Management System
- User registration & login (NextAuth)
- User profile pages
- Edit profile (dengan file upload)
- Database dengan Prisma
- Protected routes
- API routes untuk CRUD
- Form validation
- Environment variables
- Error handling
- Success notifications

---

## Minggu 46-47: Advanced Next.js Features

### Hari 322: Middleware
* Next.js Middleware
* middleware.ts/js file
* Rewriting & redirecting
* Authentication checks
* A/B testing

**Project terkait**: Middleware Implementation
- Create middleware
- Authentication middleware
- Redirect based on user role
- Localization middleware
- Rate limiting
- Custom headers
- Cookie handling
- Middleware chaining

### Hari 323: Internationalization (i18n)
* next-i18next setup
* Multiple languages
* Language switching
* Locale routing
* Translation files

**Project terkait**: Multi-Language Website
- Setup i18n
- Translation files (en, id)
- Language switcher
- Locale detection
- SEO untuk multiple languages
- RTL support
- Date/number formatting
- Dynamic content translation

### Hari 324: Image Optimization Deep Dive
* next/image advanced features
* Responsive images
* Image formats (WebP, AVIF)
* Blur placeholder
* Priority loading

**Project terkait**: Image Gallery
- Optimized image gallery
- Lazy loading
- Blur placeholders
- Responsive sizes
- Different formats
- Priority images
- External images
- Image modal/lightbox

### Hari 325: Performance Optimization
* Code splitting
* Dynamic imports
* Bundle analyzer
* Lazy loading components
* Font optimization

**Project terkait**: Performance Audit
- Install bundle analyzer
- Analyze bundle size
- Dynamic imports untuk heavy components
- Lazy load below-fold content
- Font optimization
- Lighthouse score improvement
- Core Web Vitals
- Before/after comparison

### Hari 326: SEO & Analytics
* next-seo library
* Structured data
* Sitemap generation
* Google Analytics integration
* Search Console setup

**Project terkait**: SEO-Optimized Blog
- Install next-seo
- SEO config
- Open Graph tags
- Twitter cards
- JSON-LD structured data
- Dynamic sitemaps
- Robots.txt
- Google Analytics
- Search Console verification

### Hari 327: Error Handling
* Custom error pages (404, 500)
* Error boundaries
* Error reporting
* Graceful degradation

**Project terkait**: Error Handling System
- Custom 404 page
- Custom 500 page
- Error boundary components
- API error handling
- User-friendly error messages
- Error logging
- Retry mechanisms
- Fallback UI

### Hari 328: Progressive Web App (PWA)
* next-pwa plugin
* Service workers
* Offline support
* App manifest
* Install prompts

**Project terkait**: PWA Blog
- Install next-pwa
- Configure service worker
- Create manifest.json
- Offline fallback page
- Cache strategies
- Install prompt
- Push notifications setup
- App-like experience

### Hari 329-330: Real-time Features
* Socket.io dengan Next.js
* Real-time updates
* WebSocket API routes
* Presence system

**Project terkait**: Real-time Chat App
- Setup Socket.io dengan Next.js
- WebSocket server di API route
- Real-time messaging
- User presence (online/offline)
- Typing indicators
- Message history
- Rooms/channels
- Disconnect handling

### Hari 331-332: Testing Next.js Apps
* Jest & React Testing Library setup
* Testing pages
* Testing API routes
* E2E testing dengan Cypress
* Testing data fetching

**Project terkait**: Comprehensive Test Suite
- Setup Jest untuk Next.js
- Test React components
- Test pages dengan mocked data
- Test API routes
- Mock getStaticProps/getServerSideProps
- Cypress E2E tests
- Test coverage
- CI/CD integration ready

### Hari 333-334: State Management
* Context API di Next.js
* Redux Toolkit setup
* Zustand di Next.js
* Server state vs Client state
* Hydration issues

**Project terkait**: Global State Management
- Setup Redux Toolkit
- Persist state
- Hydration handling
- Server state (React Query/SWR)
- Client state (Redux)
- Context for theme/auth
- Optimistic updates
- State synchronization

### Hari 335: Review Week 46-47 & Project
* Review advanced features

**Project terkait**: Advanced Blog Platform
- Multi-language support (i18n)
- PWA capabilities
- Real-time comments
- Image optimization
- SEO optimized
- Performance optimized
- Global state management
- Comprehensive testing
- Error handling
- Analytics integration
- Middleware protection
- Admin dashboard

---

## Minggu 48: App Router (Next.js 13+)

### Hari 336: App Router Introduction
* App directory structure
* Server Components default
* Client Components
* Layouts & Templates
* Migration dari Pages Router

**Project terkait**: First App Router Project
- Create app directory
- Layout.js & page.js
- Server Components
- Client Components ('use client')
- Nested layouts
- Compare dengan Pages Router
- Understanding new paradigm

### Hari 337: Server Components Deep Dive
* Server Components benefits
* Data fetching di Server Components
* Async components
* Streaming & Suspense

**Project terkait**: Server Components Demo
- Fetch data di Server Components
- No client-side JavaScript untuk data
- Suspense boundaries
- Streaming SSR
- Loading states
- Error handling
- Nested data fetching

### Hari 338: Client Components & Interactivity
* When to use Client Components
* 'use client' directive
* Hydration
* Composing Server & Client Components

**Project terkait**: Hybrid Component App
- Server Components untuk static content
- Client Components untuk interactive features
- Pass server data to client components
- Event handlers
- State management
- Form interactivity
- Optimal bundle size

### Hari 339: New Data Fetching
* fetch() dengan caching options
* revalidate strategies
* Dynamic vs Static rendering
* Route segment config

**Project terkait**: Advanced Data Fetching
- fetch dengan cache options
- Revalidate time-based
- Revalidate on-demand
- Static params
- Dynamic params
- generateStaticParams
- Force-dynamic vs force-static

### Hari 340: Route Handlers (API Routes)
* Route handlers di App Router
* GET, POST, etc handlers
* Request & Response objects
* Streaming responses

**Project terkait**: Modern API Routes
- Route handlers (route.js)
- Different HTTP methods
- Dynamic routes
- Middleware
- Streaming API responses
- Edge runtime
- CORS handling

### Hari 341: Loading & Error States
* loading.js files
* error.js files
* Suspense boundaries
* Error boundaries
* not-found.js

**Project terkait**: UX Optimization
- Loading UI per route
- Skeleton screens
- Error boundaries per segment
- Custom error pages
- Not found pages
- Graceful error recovery
- Streaming with loading states

### Hari 342: Review Week 48 & Project
* Review App Router fundamentals

**Project terkait**: Blog dengan App Router
- Complete blog app
- Server Components untuk posts
- Client Components untuk comments
- Nested layouts
- Loading states
- Error handling
- API route handlers
- Image optimization
- Metadata API
- SEO optimized

---

## Minggu 49: Advanced App Router Features

### Hari 343: Parallel Routes & Intercepting Routes
* Parallel routes (@folder)
* Slot rendering
* Intercepting routes ((..))
* Modal routes

**Project terkait**: Advanced Routing Patterns
- Dashboard dengan parallel routes
- Modal intercepting routes
- Slot-based layouts
- Photo gallery dengan modals
- Conditional rendering
- Complex layouts

### Hari 344: Route Groups & Dynamic Segments
* Route groups (folder)
* Dynamic segments [id]
* Catch-all [...slug]
* Optional catch-all [[...slug]]

**Project terkait**: E-commerce Structure
- Route groups untuk organization
- (marketing) vs (shop) routes
- Dynamic product pages
- Category catch-all routes
- Optional segments
- Clean URL structure

### Hari 345: Metadata API
* Metadata object
* generateMetadata function
* Static vs Dynamic metadata
* Open Graph images

**Project terkait**: SEO-Optimized Site
- Static metadata
- Dynamic metadata per page
- generateMetadata dengan data
- OG images generation
- Twitter cards
- JSON-LD
- Sitemap generation
- Robots.txt

### Hari 346: Server Actions
* Server Actions introduction
* Form actions
* Progressive enhancement
* Revalidation after mutations

**Project terkait**: Form dengan Server Actions
- Create form dengan Server Actions
- 'use server' directive
- Form submission tanpa API route
- Revalidate data after submit
- Error handling
- Progressive enhancement
- Loading states
- Optimistic updates

### Hari 347: Streaming & Suspense Advanced
* Streaming SSR
* Suspense untuk data fetching
* Nested Suspense
* React Server Components streaming

**Project terkait**: Optimized Dashboard
- Stream different page sections
- Nested Suspense boundaries
- Skeleton components
- Progressive rendering
- Fast initial paint
- Gradual content loading
- Error boundaries per section

### Hari 348: Edge Runtime
* Edge Runtime vs Node.js Runtime
* Edge Functions
* Edge API routes
* Middleware di Edge

**Project terkait**: Edge-Powered Features
- Edge API routes
- Edge middleware
- Geo-location based content
- A/B testing di edge
- Performance benefits
- Limitations understanding
- When to use Edge

### Hari 349: Review Week 49 & Project
* Review advanced App Router

**Project terkait**: Social Media Feed
- Complex routing structure
- Parallel routes untuk feed & sidebar
- Intercepting routes untuk modals
- Server Actions untuk posting
- Streaming untuk infinite scroll
- Edge middleware untuk auth
- Metadata per post
- Optimistic updates
- Real-time features

---

## Minggu 50: Database & Backend Integration

### Hari 350-351: Prisma Deep Dive
* Advanced Prisma features
* Relations & joins
* Transactions
* Aggregations
* Full-text search

**Project terkait**: Complex Data Models
- Multi-model schema (User, Post, Comment, Like)
- One-to-many relations
- Many-to-many relations
- Cascading deletes
- Transactions
- Aggregation queries
- Prisma Client extensions

### Hari 352: Database Migrations
* Prisma migrations
* Migration workflows
* Seeding database
* Schema changes

**Project terkait**: Migration System
- Create initial migration
- Add new models
- Modify existing models
- Seed data
- Reset database
- Migration history
- Production migrations
- Rollback strategies

### Hari 353: Authentication Deep Dive
* NextAuth.js advanced
* Custom providers
* Callbacks & events
* Database sessions
* JWT customization

**Project terkait**: Complete Auth System
- Multiple OAuth providers
- Custom credentials provider
- Email verification
- Password reset
- Role-based access
- Session customization
- Refresh tokens
- Account linking

### Hari 354: Authorization & Permissions
* Role-based access control
* Permission systems
* Protected routes
* API authorization

**Project terkait**: RBAC System
- User roles (admin, moderator, user)
- Permissions matrix
- Middleware untuk authorization
- Protected pages
- Protected API routes
- Conditional UI based on permissions
- Audit logging

### Hari 355: File Storage Solutions
* Upload to S3/Cloudinary
* Presigned URLs
* Direct uploads
* Image transformations

**Project terkait**: Media Management System
- File upload to cloud
- Direct browser uploads
- Presigned URLs
- Image transformations
- Video uploads
- File management dashboard
- CDN integration
- Metadata storage

### Hari 356: Email System
* Transactional emails
* Email templates
* Email queue system
* Email verification

**Project terkait**: Complete Email Service
- Setup Resend/SendGrid
- Email templates (React Email)
- Welcome emails
- Verification emails
- Password reset emails
- Email queue dengan jobs
- Email tracking
- Unsubscribe system

### Hari 357: Review Week 50 & Project
* Review backend integration

**Project terkait**: User Platform
- Complete authentication
- User profiles dengan file uploads
- Email notifications
- Database dengan Prisma
- Migrations & seeding
- RBAC implementation
- API routes
- Server Actions
- Image uploads to cloud
- Email verification flow

---

## Minggu 51: Advanced Full-Stack Patterns

### Hari 358: Payment Integration
* Stripe setup
* Payment intents
* Webhooks
* Subscription handling

**Project terkait**: Payment System
- Stripe integration
- Checkout flow
- Webhook handling
- Payment success/failure
- Subscription plans
- Invoice generation
- Payment history
- Refund handling

### Hari 359: Search Implementation
* Full-text search
* Algolia integration
* Search UI
* Filters & facets

**Project terkait**: Advanced Search
- Algolia setup
- Index data
- Instant search UI
- Autocomplete
- Filters (category, price, etc)
- Faceted search
- Search analytics
- Typo tolerance

### Hari 360: Real-time Data
* Pusher integration
* Real-time updates
* Presence channels
* Event broadcasting

**Project terkait**: Collaborative App
- Pusher setup
- Real-time notifications
- Live updates
- User presence
- Typing indicators
- Collaborative editing
- Activity feed
- Online user list

### Hari 361: Caching Strategies
* Next.js caching layers
* Redis integration
* Cache invalidation
* Stale-while-revalidate

**Project terkait**: Optimized Performance
- Redis setup
- API response caching
- Database query caching
- Cache invalidation strategies
- Revalidation triggers
- Cache hit rates
- Performance metrics
- Distributed caching

### Hari 362: Background Jobs
* Queue system
* Scheduled jobs
* Job processing
* Retry logic

**Project terkait**: Job Processing System
- Setup job queue (Bull/BullMQ)
- Email jobs
- Image processing jobs
- Data export jobs
- Scheduled jobs (cron)
- Job monitoring dashboard
- Failed job handling
- Job priorities

### Hari 363: Analytics & Monitoring
* Vercel Analytics
* Custom analytics
* Error tracking (Sentry)
* Performance monitoring

**Project terkait**: Monitoring Dashboard
- Setup Vercel Analytics
- Custom event tracking
- Sentry error tracking
- Performance monitoring
- User behavior analytics
- Conversion tracking
- Real User Monitoring
- Alerts & notifications

### Hari 364: Review Week 51 & Project
* Review advanced patterns

**Project terkait**: SaaS Application Foundation
- Multi-tenant architecture
- Stripe subscription billing
- User authentication & authorization
- Real-time features (Pusher)
- Email system
- Background jobs
- Caching layer
- Search functionality
- Analytics & monitoring
- Admin dashboard
- API documentation

---

## Minggu 52-54: Deployment & Production

### Hari 365: Deployment to Vercel
* Vercel deployment
* Environment variables
* Domain configuration
* Preview deployments
* Analytics

**Project terkait**: Production Deployment
- Deploy to Vercel
- Configure environment vars
- Custom domain setup
- Preview environments
- Git integration
- Deployment monitoring
- Edge network
- Automatic HTTPS

### Hari 366: Database Hosting
* Database providers (PlanetScale, Supabase, MongoDB Atlas)
* Connection pooling
* Database backups
* Scaling strategies

**Project terkait**: Production Database Setup
- Setup production database
- Connection pooling
- Automated backups
- Monitoring
- Performance tuning
- Migration running
- Security configuration
- Disaster recovery plan

### Hari 367: CDN & Asset Optimization
* CDN configuration
* Image CDN
* Static asset caching
* Edge caching

**Project terkait**: Asset Optimization
- Cloudflare/Cloudinary setup
- Image optimization pipeline
- Static asset CDN
- Cache headers
- Compression
- Asset versioning
- Performance testing

### Hari 368: CI/CD Pipeline
* GitHub Actions
* Automated testing
* Automated deployment
* Quality checks

**Project terkait**: CI/CD Setup
- GitHub Actions workflow
- Run tests on PR
- Lint checking
- Type checking
- Build verification
- Automated deployment
- Rollback strategies
- Deployment notifications

### Hari 369: Monitoring & Logging
* Application monitoring
* Log aggregation
* Error tracking
* Performance metrics

**Project terkait**: Production Monitoring
- Setup monitoring tools
- Log aggregation
- Error alerting
- Performance dashboards
- Uptime monitoring
- API monitoring
- User session recording
- Custom metrics

### Hari 370: Security Best Practices
* Security headers
* CORS configuration
* Rate limiting
* DDoS protection
* Input sanitization

**Project terkait**: Security Audit
- Security headers check
- CORS configuration
- Rate limiting implementation
- Input validation everywhere
- SQL injection prevention
- XSS prevention
- CSRF protection
- Security testing

### Hari 371: Performance Optimization
* Lighthouse optimization
* Core Web Vitals
* Bundle size optimization
* Database query optimization

**Project terkait**: Performance Tuning
- Lighthouse audit
- Fix Core Web Vitals
- Reduce bundle size
- Optimize images
- Database indexing
- Query optimization
- Lazy loading
- Code splitting

### Hari 372: SEO & Marketing
* SEO checklist
* Meta tags optimization
* Sitemap & robots.txt
* Google Search Console
* Social media integration

**Project terkait**: SEO Optimization
- Complete SEO audit
- Optimize all meta tags
- Generate sitemaps
- Submit to Search Console
- Schema markup
- Social sharing optimization
- Page speed optimization
- Mobile optimization

### Hari 373-374: Scalability Planning
* Horizontal vs Vertical scaling
* Load balancing
* Microservices consideration
* Database sharding

**Project terkait**: Scalability Architecture
- Design scalable architecture
- Load balancing strategies
- Database replication
- Caching layers
- CDN strategy
- Microservices planning
- Auto-scaling configuration
- Capacity planning

### Hari 375: Backup & Disaster Recovery
* Backup strategies
* Disaster recovery plan
* Data retention policies
* Restore procedures

**Project terkait**: DR Plan
- Automated backup setup
- Database snapshots
- File storage backups
- Recovery procedures
- Backup testing
- Data retention policy
- Disaster scenarios
- Documentation

---

## Minggu 55-58: Final Projects Fase 4

### Hari 376-385: Project 1 - Full-Stack E-Learning Platform

**Project**: Complete Online Learning Platform

**Features to implement**:

**Day 376-377: Foundation**
- Next.js 13+ App Router setup
- Prisma schema (User, Course, Lesson, Quiz, Progress)
- NextAuth.js authentication (credentials + OAuth)
- Role-based access (student, instructor, admin)
- Responsive layout dengan Tailwind CSS

**Day 378-379: Course Management**
- Course creation (instructors only)
- Rich text editor untuk content
- Video upload to cloud (Cloudinary)
- Course categories & tags
- Curriculum builder (lessons, quizzes)
- Draft & publish workflow

**Day 380-381: Student Features**
- Course catalog dengan search & filters
- Course enrollment
- Video player dengan progress tracking
- Quiz system dengan scoring
- Progress tracking & completion
- Certificate generation
- Bookmarks & notes

**Day 382-383: Advanced Features**
- Payment integration (Stripe)
- Subscription plans
- Discussion forums per course
- Live Q&A (real-time dengan Pusher)
- Ratings & reviews
- Course recommendations
- Wishlist feature

**Day 384-385: Admin & Production**
- Admin dashboard (analytics)
- Revenue tracking
- User management
- Content moderation
- Email notifications
- SEO optimization
- Performance optimization
- Deployment to production

**Technical Stack**:
- Next.js 13+ (App Router)
- TypeScript
- Prisma + PostgreSQL
- NextAuth.js
- Tailwind CSS + shadcn/ui
- Stripe
- Cloudinary
- Pusher (real-time)
- Resend (emails)
- React Hook Form + Zod

---

### Hari 386-395: Project 2 - SaaS Project Management Tool

**Project**: Complete Project Management Platform (Trello/Asana-like)

**Features to implement**:

**Day 386-387: Core Setup**
- Next.js App Router
- Database schema (Workspace, Project, Board, Task, User)
- Multi-tenant architecture
- Authentication & authorization
- Team invitation system

**Day 388-389: Board & Task Management**
- Kanban boards (drag & drop)
- Task CRUD operations
- Task assignments
- Labels & priorities
- Due dates & reminders
- File attachments
- Task comments
- Activity logs

**Day 390-391: Collaboration Features**
- Real-time updates (Pusher/Socket.io)
- User presence indicators
- Collaborative editing
- Mentions & notifications
- Team chat per project
- @mentions in comments
- Emoji reactions

**Day 392-393: Advanced Features**
- Gantt chart view
- Calendar view
- Task dependencies
- Time tracking
- Recurring tasks
- Custom fields
- Templates
- Automation rules
- Webhooks

**Day 393-394: Business Features**
- Subscription billing (Stripe)
- Team management
- Role & permission system
- Usage analytics
- Reports & insights
- Export data
- API access
- Integrations (Slack, GitHub)

**Day 395: Polish & Deploy**
- Performance optimization
- Security audit
- Email notifications
- Mobile responsive
- PWA features
- SEO optimization
- Documentation
- Production deployment

**Technical Stack**:
- Next.js 13+ (App Router)
- TypeScript
- Prisma + PostgreSQL
- NextAuth.js
- Tailwind CSS + Radix UI
- React DnD / dnd-kit
- Stripe
- Pusher
- Resend
- Vercel Analytics
- React Query

---

### Hari 396-400: Portfolio Preparation & Review

**Day 396: Portfolio Website**
- Build personal portfolio dengan Next.js
- Showcase projects dari Fase 1-4
- About section
- Skills showcase
- Contact form
- Blog section
- Resume download
- SEO optimized
- Fast performance

**Day 397: Project Documentation**
- Write README untuk all projects
- Architecture diagrams
- Setup instructions
- API documentation
- Screenshots & demos
- Video walkthroughs
- Deployment guides
- Contribution guidelines

**Day 398: Code Quality Review**
- Code review all projects
- Refactor code smells
- Add missing tests
- Update dependencies
- Fix security issues
- Performance audit
- Accessibility check
- Browser compatibility

**Day 399: LinkedIn & GitHub Profile**
- Update LinkedIn profile
- Optimize GitHub profile
- Pin best repositories
- Write project descriptions
- Add relevant skills
- Create GitHub profile README
- Showcase contributions
- Professional summary

**Day 400: Career Preparation**
- Resume update dengan projects
- Cover letter templates
- Interview preparation
- System design practice
- Coding challenge practice
- Behavioral questions prep
- Salary negotiation research
- Job application strategy
- Portfolio review
- Networking plan

---

## 🎉 Congratulations! Fase 4 Complete!

Anda telah menguasai:
- ✅ Next.js fundamentals (Pages & App Router)
- ✅ Server-Side Rendering (SSR) & Static Generation (SSG)
- ✅ Server Components & Client Components
- ✅ Advanced routing patterns
- ✅ Full-stack API development
- ✅ Database integration (Prisma)
- ✅ Authentication & Authorization
- ✅ Payment integration (Stripe)
- ✅ Real-time features
- ✅ File uploads & media management
- ✅ Email systems
- ✅ Background jobs
- ✅ Search functionality
- ✅ SEO & Performance optimization
- ✅ Testing full-stack apps
- ✅ Deployment & DevOps
- ✅ Production monitoring
- ✅ Security best practices
- ✅ Scalability planning

**Skill Level**: Full-Stack Developer dengan kemampuan production-ready!

**Portfolio Projects dari Fase 4**:
1. E-Learning Platform (Full-featured online learning)
2. SaaS Project Management Tool (Collaborative team tool)
3. Personal Portfolio Website (Professional showcase)

**Complete Journey (Hari 1-400)**:
- Fase 1: JavaScript & DOM fundamentals
- Fase 2: TypeScript & React mastery
- Fase 3: Node.js & Express backend
- Fase 4: Next.js full-stack development

**You're now ready for**:
- Junior to Mid-level Full-Stack positions
- Freelance projects
- Building your own SaaS products
- Contributing to open-source
- Teaching others

**Next Step**: Fase 5 akan fokus pada advanced topics, specialization, system design, dan building portfolio-worthy complex projects!

🚀 **Ready to dominate the job market!**
