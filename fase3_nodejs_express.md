# Kurikulum Belajar Web Development: Fase 3
## Hari 201-300: Node.js & Express Backend Development

---

## Minggu 29: Node.js Fundamentals

### Hari 201: Introduction to Node.js
* Apa itu Node.js dan V8 Engine
* Node.js vs Browser JavaScript
* Installing Node.js & NPM
* Node REPL
* Running JavaScript files dengan Node

**Project terkait**: First Node.js Program
- Hello World di Node.js
- Read command line arguments (process.argv)
- Environment variables (process.env)
- Console methods exploration
- Simple calculator via command line
- File info display (process.cwd, __dirname, __filename)

### Hari 202: Node.js Modules System
* CommonJS modules (require, module.exports)
* ES Modules (import, export) di Node.js
* Built-in modules
* Creating custom modules
* Module resolution

**Project terkait**: Math Utility Library
- Create math modules (add, subtract, multiply, divide)
- String utility module
- Main file yang import all modules
- Export multiple functions
- Default vs named exports
- Module caching demonstration
- Organize project dengan folders

### Hari 203: File System Module
* fs.readFile & fs.readFileSync
* fs.writeFile & fs.writeFileSync
* fs.appendFile
* fs.unlink (delete)
* Working dengan directories

**Project terkait**: File Manager CLI
- Read file content
- Write to file
- Append to file
- Delete file
- List files di directory
- Create directory
- Command line interface untuk operations
- Error handling untuk file operations

### Hari 204: Path Module & OS Module
* path.join, path.resolve
* path.basename, path.dirname, path.extname
* os.platform, os.cpus, os.freemem
* os.homedir, os.hostname

**Project terkait**: System Info Tool
- Display OS information
- CPU details
- Memory usage
- File path manipulations
- Cross-platform path handling
- Home directory finder
- System statistics display
- Export report to file

### Hari 205: Events & Event Emitter
* EventEmitter class
* on() & emit() methods
* once() method
* removeListener()
* Custom event emitters

**Project terkait**: Custom Logger System
- Create Logger class extends EventEmitter
- Emit events untuk different log levels (info, warn, error)
- Multiple listeners untuk same event
- Log to console
- Log to file
- Timestamp untuk each log
- Event-driven architecture demonstration

### Hari 206: Streams & Buffers
* Readable streams
* Writable streams
* Pipe method
* Buffer basics
* Stream events

**Project terkait**: File Copy Tool dengan Progress
- Large file copy menggunakan streams
- Progress indicator
- Pipe demonstration
- Buffer manipulation
- Compare stream vs non-stream approach
- Memory usage comparison
- CSV reader dengan streams

### Hari 207: Review Week 29 & Project
* Review Node.js fundamentals

**Project terkait**: CLI Task Manager
- CRUD operations untuk tasks via command line
- Store tasks di JSON file
- Use fs module untuk persistence
- EventEmitter untuk notifications
- Streams untuk exporting large data
- Path module untuk file organization
- Commands: add, list, complete, delete, search
- Color output di terminal
- Error handling

---

## Minggu 30: HTTP & Express Basics

### Hari 208: HTTP Module
* Creating HTTP server
* Request & Response objects
* Routing manually
* Serving HTML
* Status codes

**Project terkait**: Simple HTTP Server
- Create server dengan http module
- Multiple routes (/, /about, /contact)
- Serve HTML responses
- Handle 404 errors
- Parse URL dan query strings
- Serve static files (CSS, images)
- Different content types

### Hari 209: Introduction to Express.js
* Installing Express
* First Express app
* App structure
* Basic routing
* Response methods (send, json)

**Project terkait**: Express Hello World
- Setup Express project
- Basic routes (GET /, /about, /api)
- Send JSON responses
- Send HTML
- app.listen dengan callback
- Nodemon untuk auto-restart
- Environment variables setup

### Hari 210: Express Routing
* Route methods (GET, POST, PUT, DELETE)
* Route parameters
* Query strings
* Route chaining

**Project terkait**: REST API Basics
- User routes (/users)
- GET all users
- GET single user by ID (route params)
- Query string filtering (?role=admin)
- POST new user
- PUT update user
- DELETE user
- In-memory data storage (array)

### Hari 211: Middleware Basics
* What is middleware
* app.use()
* next() function
* Built-in middleware (express.json, express.urlencoded)
* Third-party middleware

**Project terkait**: Middleware Playground
- Logger middleware (log requests)
- Body parser middleware
- Custom middleware untuk authentication check
- Error handling middleware
- Multiple middleware chaining
- Middleware order importance
- Route-specific middleware

### Hari 212: Static Files & Template Engines
* express.static middleware
* EJS template engine
* Rendering views
* Passing data to templates
* Layouts & partials

**Project terkait**: Dynamic Website dengan EJS
- Setup EJS
- Create views (home, about, products)
- Render dynamic data
- Partials (header, footer, navbar)
- Passing variables to views
- Loops dalam templates
- Conditionals dalam templates
- Static assets (CSS, JS, images)

### Hari 213: Request & Response Deep Dive
* req.body, req.params, req.query
* req.headers
* res.send, res.json, res.render
* res.status, res.redirect
* res.download, res.sendFile

**Project terkait**: Request Inspector API
- Endpoint yang display all request info
- Log headers
- Parse body (JSON, URL-encoded, form-data)
- Query parameters
- Route parameters
- Download file endpoint
- Redirect examples
- Set custom headers

### Hari 214: Review Week 30 & Project
* Review Express basics

**Project terkait**: Blog API (Version 1)
- In-memory blog posts storage
- GET /posts (all posts)
- GET /posts/:id (single post)
- POST /posts (create post)
- PUT /posts/:id (update post)
- DELETE /posts/:id (delete post)
- Validation middleware
- Error handling
- Logger middleware
- Response formatting
- Query filtering (by author, category)

---

## Minggu 31: Working with Data

### Hari 215: Working with JSON
* Reading JSON files
* Writing JSON files
* JSON validation
* JSON as database simulation

**Project terkait**: JSON Database Manager
- CRUD operations dengan JSON file
- Read from db.json
- Write to db.json
- Update entries
- Delete entries
- Atomic writes (prevent corruption)
- Backup functionality
- Search & filter data

### Hari 216-217: File Uploads
* Multer middleware
* Single file upload
* Multiple files upload
* File validation (size, type)
* Storing files

**Project terkait**: File Upload API
- Install multer
- Single image upload endpoint
- Multiple files upload
- File type validation (images only)
- File size limit
- Store files dengan unique names
- Serve uploaded files
- Delete uploaded files
- Image metadata extraction

### Hari 218: Form Handling
* Parsing form data
* express.urlencoded
* Form validation
* CSRF protection basics

**Project terkait**: Contact Form Backend
- POST /contact endpoint
- Parse form data
- Validate fields (required, email format)
- Store submissions di JSON
- Send confirmation response
- Rate limiting untuk spam prevention
- Email validation
- Sanitize inputs

### Hari 219: Data Validation dengan Joi
* Installing Joi
* Schema validation
* Custom error messages
* Async validation

**Project terkait**: Validation Middleware System
- Joi schemas untuk different entities
- User validation (email, password strength)
- Product validation
- Validation middleware
- Custom error responses
- Array validation
- Nested object validation
- Conditional validation

### Hari 220: Environment Variables & Config
* dotenv package
* config management
* Different environments (dev, prod, test)
* Sensitive data protection

**Project terkait**: Multi-Environment Setup
- .env file setup
- Load environment variables
- Config file untuk different environments
- Database URLs per environment
- API keys management
- Port configuration
- Debug mode toggle
- Never commit .env to git

### Hari 221: Review Week 31 & Project
* Review data handling

**Project terkait**: Product Catalog API
- Products stored di JSON file
- CRUD endpoints
- Image upload untuk products
- Joi validation untuk all inputs
- Environment-based configuration
- File upload dengan multer
- Search & filter products
- Pagination
- Sorting
- Error handling
- Request validation
- Response formatting

---

## Minggu 32-33: Database Integration - MongoDB

### Hari 222: MongoDB Introduction
* NoSQL vs SQL
* MongoDB basics
* Installing MongoDB
* MongoDB Compass
* Collections & Documents

**Project terkait**: MongoDB Setup & Exploration
- Install MongoDB locally (atau MongoDB Atlas)
- Create database
- Create collection
- Insert documents manually
- Query documents
- Update documents
- Delete documents
- MongoDB Compass usage

### Hari 223: Mongoose ODM - Basics
* Installing Mongoose
* Connecting to MongoDB
* Schema definition
* Model creation
* Basic CRUD operations

**Project terkait**: First Mongoose App
- Connect to MongoDB
- Define User schema
- Create User model
- Create users (save)
- Find users
- Update users
- Delete users
- Schema validation basics

### Hari 224: Mongoose Schemas & Models
* Schema types
* Required fields
* Default values
* Validators
* Custom validators

**Project terkait**: Product Management System
- Product schema (name, price, description, category, stock)
- Built-in validators (required, min, max)
- Custom validators (price must be positive)
- Default values (stock = 0)
- Enum for categories
- Timestamps (createdAt, updatedAt)
- CRUD operations

### Hari 225: Mongoose Queries
* find(), findOne(), findById()
* Filtering & sorting
* Limiting & pagination
* Select specific fields
* Query operators ($gt, $lt, $in, dll)

**Project terkait**: Advanced Product Queries
- Find all products
- Find by ID
- Filter by category
- Filter by price range ($gte, $lte)
- Sort by price/name
- Pagination (skip, limit)
- Search by name (regex)
- Select only specific fields
- Count documents

### Hari 226: Mongoose Relationships
* One-to-One
* One-to-Many
* Many-to-Many
* Populate method
* Referenced vs Embedded documents

**Project terkait**: Blog dengan Relationships
- User model
- Post model (author reference ke User)
- Comment model (post & user references)
- One-to-Many (User -> Posts)
- Populate author saat get posts
- Populate comments saat get post
- Virtual properties
- Nested populate

### Hari 227: Mongoose Middleware & Virtuals
* Pre & post hooks
* Document middleware
* Query middleware
* Virtual properties
* Virtual populate

**Project terkait**: User Authentication Preparation
- User schema dengan password
- Pre-save hook untuk hash password
- Virtual untuk fullName (firstName + lastName)
- Post-save hook untuk logging
- Pre-remove hook untuk cleanup
- Methods vs Statics
- Instance methods

### Hari 228-229: Building REST API dengan MongoDB
* Connect Express dengan MongoDB
* CRUD endpoints dengan Mongoose
* Error handling untuk DB operations
* Async/await patterns

**Project terkait**: Complete Product API
- Connect Express app ke MongoDB
- GET /products (dengan query, sort, pagination)
- GET /products/:id
- POST /products (dengan validation)
- PUT /products/:id
- DELETE /products/:id
- Error handling (not found, validation errors)
- Try-catch blocks
- Response formatting

### Hari 230-231: Advanced MongoDB Features
* Indexing
* Aggregation pipeline basics
* Text search
* Transactions basics

**Project terkait**: E-commerce Analytics
- Create indexes untuk performance
- Aggregation untuk statistics (average price, count by category)
- Text search di product descriptions
- Group by category
- Calculate totals
- Match & project stages
- Sort & limit di aggregation

### Hari 232-233: Data Modeling & Best Practices
* Schema design patterns
* Normalization vs Denormalization
* Embedding vs Referencing
* Performance considerations

**Project terkait**: Social Media Data Model
- User model
- Post model (embedded comments vs referenced)
- Like system (array of user IDs vs separate collection)
- Follow system (followers array)
- Design decisions documentation
- Performance testing
- Index optimization
- Query optimization

### Hari 234-235: Review & Project
* Review MongoDB & Mongoose

**Project terkait**: Task Management API dengan MongoDB
- User authentication (basic)
- Task model dengan relationships
- Project model
- User can have multiple projects
- Project can have multiple tasks
- Task assigned to user
- Complete REST API
- Validation
- Error handling
- Pagination & filtering
- Populate relationships
- Aggregation untuk statistics
- Indexes untuk performance

---

## Minggu 34: Authentication & Authorization

### Hari 236: Password Hashing
* bcrypt library
* Hashing passwords
* Comparing passwords
* Salt rounds

**Project terkait**: Password Security Demo
- Install bcrypt
- Hash password saat register
- Store hashed password
- Compare password saat login
- Salt rounds configuration
- Never store plain passwords
- Password strength validation

### Hari 237-238: JWT Authentication
* JSON Web Tokens concept
* Creating tokens
* Verifying tokens
* Token structure (header, payload, signature)

**Project terkait**: JWT Auth System
- Install jsonwebtoken
- Generate JWT saat login
- Sign token dengan secret
- Verify token middleware
- Decode token
- Token expiration
- Refresh tokens concept
- Protected routes

### Hari 239: Session-based Authentication
* express-session
* Session storage
* Session cookies
* Session vs JWT

**Project terkait**: Session Auth Implementation
- Install express-session
- Configure session middleware
- Login creates session
- Session storage (memory store)
- Check session di routes
- Logout destroys session
- Session expiration
- Compare dengan JWT approach

### Hari 240: User Registration & Login Flow
* Registration endpoint
* Login endpoint
* Password validation
* Email uniqueness
* Secure password requirements

**Project terkait**: Complete Auth API
- POST /register
- POST /login
- POST /logout
- Hash password dengan bcrypt
- Generate JWT token
- Validate email uniqueness
- Password strength requirements
- Return user data (without password)
- Error handling (user exists, wrong password)

### Hari 241: Protected Routes & Middleware
* Auth middleware
* Extracting token from headers
* Verifying user
* Attaching user to request

**Project terkait**: Protected Endpoints
- Auth middleware (verify JWT)
- Protected routes (require authentication)
- GET /profile (protected)
- PUT /profile (protected)
- req.user dari decoded token
- Authorization header handling
- Token refresh mechanism
- Middleware error handling

### Hari 242: Role-Based Access Control (RBAC)
* User roles
* Permission checking
* Role middleware
* Admin vs User routes

**Project terkait**: RBAC System
- User schema dengan role field (admin, user, moderator)
- Role-checking middleware
- Admin-only routes (delete users, view all users)
- Moderator routes
- User routes
- Permission denied errors
- Multiple role support
- Dynamic permissions

### Hari 243: Review Week 34 & Project
* Review authentication & authorization

**Project terkait**: Secure Blog API
- User registration & login
- JWT authentication
- Users can create posts (authenticated)
- Users can only edit/delete own posts
- Admin can delete any post
- Public routes (view posts)
- Protected routes (create, edit, delete)
- Role-based permissions
- Profile management
- Password change endpoint
- Email verification (simulation)

---

## Minggu 35: Advanced Express & Error Handling

### Hari 244: Advanced Error Handling
* Error handling middleware
* Custom error classes
* Async error handling
* Error logging

**Project terkait**: Error Handling System
- Custom error classes (NotFoundError, ValidationError, AuthError)
- Centralized error handler middleware
- Async error wrapper
- Error logging ke file
- Different error responses untuk different environments
- Stack trace di development
- User-friendly messages di production

### Hari 245: Input Validation & Sanitization
* express-validator
* Validation chains
* Custom validators
* Sanitization

**Project terkait**: Validation System
- Install express-validator
- Validation untuk registration (email, password, username)
- Validation untuk product creation
- Custom validators (check username availability)
- Sanitization (trim, escape)
- Validation error handling
- Multiple field validation
- Conditional validation

### Hari 246: Request Rate Limiting
* express-rate-limit
* Rate limiting strategies
* Per-route rate limits
* IP-based limiting

**Project terkait**: API Rate Limiter
- Install express-rate-limit
- Global rate limit
- Stricter limits untuk auth routes
- Different limits untuk different endpoints
- Rate limit headers
- Custom error messages
- Whitelist certain IPs
- Redis store untuk distributed systems (introduction)

### Hari 247: CORS & Security Headers
* CORS configuration
* Helmet.js
* Security best practices
* XSS protection

**Project terkait**: API Security Hardening
- Install cors & helmet
- Configure CORS (allowed origins)
- Helmet untuk security headers
- XSS protection
- Content Security Policy
- Prevent clickjacking
- HTTPS enforcement (theory)
- Secure cookies

### Hari 248: Logging & Monitoring
* Morgan logger
* Winston logger
* Log levels
* Log rotation
* Error tracking

**Project terkait**: Comprehensive Logging System
- Install morgan & winston
- HTTP request logging (morgan)
- Application logging (winston)
- Different log levels (info, warn, error)
- Log to files
- Separate error logs
- Log rotation
- Timestamp & formatting
- Logs di different environments

### Hari 249: API Documentation
* Swagger/OpenAPI
* swagger-jsdoc & swagger-ui-express
* Documenting endpoints
* API versioning

**Project terkait**: API Documentation Setup
- Install Swagger tools
- Define API schemas
- Document all endpoints
- Request/response examples
- Authentication documentation
- Try-it-out feature
- API versioning (/api/v1)
- Export documentation

### Hari 250: Review Week 35 & Project
* Review advanced Express concepts

**Project terkait**: Production-Ready API Template
- Complete Express boilerplate
- Error handling system
- Validation & sanitization
- Rate limiting
- Security headers
- CORS configured
- Logging system
- API documentation
- Authentication ready
- Database connection
- Environment configurations
- Scripts untuk dev/prod
- README documentation

---

## Minggu 36: Testing Backend Applications

### Hari 251: Testing Introduction
* Testing pyramid
* Jest untuk Node.js
* Unit testing basics
* Test structure (describe, it)

**Project terkait**: First Backend Tests
- Setup Jest
- Test utility functions
- Test pure functions (validation, formatting)
- Assertions (expect)
- Test suites organization
- Run tests
- Watch mode
- Coverage report

### Hari 252: Testing Express Routes
* Supertest library
* Testing HTTP endpoints
* Mock database
* Setup & teardown

**Project terkait**: API Route Testing
- Install supertest
- Test GET endpoints
- Test POST endpoints
- Test response status codes
- Test response body
- Test headers
- Setup test database
- Cleanup after tests

### Hari 253: Testing with Database
* MongoDB Memory Server
* Test database isolation
* Seeding test data
* Cleanup strategies

**Project terkait**: Database Integration Tests
- Install mongodb-memory-server
- Setup in-memory MongoDB
- Seed test data
- Test CRUD operations
- Test dengan real database operations
- Cleanup after each test
- beforeAll & afterAll hooks

### Hari 254: Mocking & Stubbing
* Mocking dependencies
* Stubbing external services
* Jest mocks
* Mocking database calls

**Project terkait**: Mock External Services
- Mock email service
- Mock payment gateway
- Mock file upload
- Mock third-party APIs
- Stub database methods
- Verify mock calls
- Test error scenarios

### Hari 255: Testing Authentication
* Testing login flow
* Testing protected routes
* Mock JWT tokens
* Testing permissions

**Project terkait**: Auth System Tests
- Test registration endpoint
- Test login endpoint
- Test protected routes dengan token
- Test invalid tokens
- Test expired tokens
- Test role-based access
- Mock authentication
- Integration tests untuk auth flow

### Hari 256: Integration & E2E Testing
* Integration test strategies
* Testing complete flows
* E2E test scenarios
* Test coverage

**Project terkait**: E2E Test Suite
- Complete user registration flow
- Create post flow (register -> login -> create)
- Update profile flow
- Delete account flow
- Error scenarios
- Happy path vs error path
- Test realistic scenarios
- High test coverage

### Hari 257: Review Week 36 & Project
* Review testing strategies

**Project terkait**: Fully Tested Blog API
- Unit tests untuk utilities
- Route tests untuk all endpoints
- Authentication tests
- Database integration tests
- Mocked external services
- E2E user flows
- 80%+ code coverage
- CI/CD ready
- Test documentation

---

## Minggu 37: Real-time Features & WebSockets

### Hari 258: WebSocket Basics
* WebSocket protocol
* Socket.io introduction
* Installing socket.io
* Client-server connection

**Project terkait**: Real-time Chat Foundation
- Install socket.io
- Setup server dengan Express
- Client HTML dengan socket.io-client
- Establish connection
- Emit events
- Listen to events
- Connection & disconnection events

### Hari 259: Socket.io Events & Rooms
* Custom events
* Broadcasting
* Rooms & namespaces
* Private messaging

**Project terkait**: Multi-Room Chat
- Join rooms
- Leave rooms
- Send message to specific room
- Broadcast to all except sender
- Private messaging between users
- User list per room
- Typing indicators
- User join/leave notifications

### Hari 260: Real-time Notifications
* Notification system
* Push notifications
* Event-driven architecture
* Notification persistence

**Project terkait**: Notification System
- Socket.io untuk real-time notifications
- Store notifications di database
- Mark as read
- Notification types (like, comment, mention)
- Badge counter
- Sound/visual alerts
- Notification history
- Clear all notifications

### Hari 261: Real-time Collaboration
* Operational transformation basics
* Conflict resolution
* Real-time updates
* Optimistic updates

**Project terkait**: Collaborative Todo List
- Multiple users editing same list
- Real-time updates
- User presence (who's online)
- Cursor positions
- Conflict handling
- Optimistic UI updates
- Sync state across clients

### Hari 262: Review & Project (Days 262-264)
* Review real-time features

**Project terkait**: Real-time Dashboard (3 days)
- Live analytics dashboard
- WebSocket connection
- Real-time data updates (mock data stream)
- Multiple charts updating live
- User activity feed
- Notification system
- Room-based subscriptions
- Responsive updates
- Graceful degradation (fallback to polling)
- Connection status indicator
- Reconnection logic

---

## Minggu 38: Advanced Backend Topics

### Hari 265: Caching Strategies
* Cache concepts
* In-memory caching
* Redis introduction
* Cache invalidation

**Project terkait**: Redis Caching Layer
- Install Redis & node-redis
- Connect to Redis
- Cache API responses
- Set expiration (TTL)
- Cache invalidation strategies
- Cache-aside pattern
- Performance comparison (with/without cache)
- Cache hit/miss statistics

### Hari 266: Email Integration
* Nodemailer setup
* Sending emails
* Email templates
* Email verification flow

**Project terkait**: Email Service
- Install nodemailer
- Configure SMTP (Gmail, SendGrid, atau Mailtrap)
- Send welcome email
- Email verification link
- Password reset email
- Email templates dengan HTML
- Attachments
- Error handling

### Hari 267: File Storage & Cloud Upload
* Cloud storage basics
* AWS S3 / Cloudinary integration
* Image optimization
* CDN concepts

**Project terkait**: Cloud File Upload
- Integrate Cloudinary (atau AWS S3)
- Upload images to cloud
- Get public URLs
- Image transformations
- Delete from cloud
- Multiple file uploads
- Progress tracking
- Fallback to local storage

### Hari 268: Background Jobs & Queues
* Job queues concept
* Bull queue introduction
* Scheduling jobs
* Retry mechanisms

**Project terkait**: Job Processing System
- Install Bull & Redis
- Create job queue
- Email sending jobs
- Image processing jobs
- Scheduled jobs (cron)
- Job priorities
- Failed job handling
- Job progress tracking
- Queue monitoring dashboard

### Hari 269: Search Functionality
* Full-text search
* Elasticsearch introduction (theory)
- Search optimization techniques
* Autocomplete

**Project terkait**: Advanced Search API
- Implement text search di MongoDB
- Create text indexes
- Search with scoring
- Fuzzy search
- Autocomplete suggestions
- Search filters
- Pagination untuk results
- Search analytics
- Recent searches

### Hari 270: Pagination & Filtering
* Cursor-based pagination
* Offset-based pagination
* Dynamic filtering
* Sorting strategies

**Project terkait**: Advanced Query API
- Offset pagination (page, limit)
- Cursor pagination (lastId)
- Dynamic filters (multiple fields)
- Multiple sort options
- Search combined dengan filters
- Total count
- Metadata (hasNextPage, hasPrevPage)
- Query builder pattern

### Hari 271: Review Week 38 & Project
* Review advanced topics

**Project terkait**: Advanced Product API
- Complete product management
- Redis caching layer
- Cloud image uploads
- Email notifications
- Background jobs (image optimization)
- Full-text search
- Advanced filtering & pagination
- Rate limiting
- API documentation
- Comprehensive error handling

---

## Minggu 39: Microservices & Architecture

### Hari 272: Microservices Introduction
* Monolith vs Microservices
* Service decomposition
* Inter-service communication
* API Gateway pattern

**Project terkait**: Microservices Architecture Planning
- Design service boundaries
- User service
- Product service
- Order service
- Communication patterns
- Database per service
- Shared vs separate databases
- Service discovery concepts

### Hari 273: Building Multiple Services
* Creating separate services
* Service communication (HTTP)
* Service coordination
* Data consistency

**Project terkait**: Multi-Service Setup
- User service (port 3001)
- Product service (port 3002)
- Order service (port 3003)
- HTTP communication between services
- Error handling cross-services
- Timeout handling
- Retry logic

### Hari 274: Message Queues & Events
* Event-driven architecture
* Message brokers (RabbitMQ concept)
* Pub/Sub pattern
* Event sourcing basics

**Project terkait**: Event-Driven System
- Event emitter untuk service communication
- User created event
- Order placed event
- Event handlers di different services
- Async event processing
- Event logging
- Event replay capability

### Hari 275: API Gateway
* Gateway pattern
* Request routing
* Load balancing basics
* Aggregation

**Project terkait**: Simple API Gateway
- Gateway service (port 3000)
- Route requests ke appropriate services
- Request/response transformation
- Aggregate data dari multiple services
- Authentication di gateway level
- Rate limiting di gateway
- Logging & monitoring

### Hari 276: Service Monitoring & Health Checks
* Health check endpoints
* Monitoring strategies
* Logging aggregation
* Alert systems

**Project terkait**: Monitoring Dashboard
- Health check endpoints (/health)
- Service status monitoring
- Uptime tracking
- Response time metrics
- Error rate monitoring
- Log aggregation dari multiple services
- Alert configuration
- Status page

### Hari 277-278: Docker Basics for Node.js
* Docker introduction
* Dockerfile untuk Node.js
* Docker Compose
* Container orchestration basics

**Project terkait**: Dockerized Services
- Create Dockerfile untuk Node.js app
- Docker image building
- Container running
- Docker Compose untuk multi-service setup
- Environment variables di containers
- Volume mounting
- Network configuration
- Development vs production images

### Hari 279: Review Week 39
* Review microservices concepts

**Project terkait**: Microservices Demo System
- 3-4 microservices
- API Gateway
- Service-to-service communication
- Shared authentication
- Event-driven updates
- Dockerized services
- Health monitoring
- Centralized logging
- Documentation

---

## Minggu 40-42: Final Projects Fase 3

### Hari 280-287: Project 1 - E-Commerce Backend API

**Project**: Complete E-Commerce REST API

**Features to implement**:

**Day 280-281: Foundation & Auth**
- Project setup dengan TypeScript
- MongoDB database design
- User authentication (JWT)
- Role-based access control (customer, seller, admin)
- Email verification
- Password reset flow

**Day 282-283: Product Management**
- Product CRUD operations
- Category management
- Image uploads (Cloudinary)
- Inventory management
- Product reviews & ratings
- Search & filters
- Pagination

**Day 284-285: Shopping & Orders**
- Shopping cart system
- Wishlist feature
- Order creation
- Order status management
- Payment integration (mock/Stripe)
- Order history
- Invoice generation

**Day 286-287: Advanced Features**
- Real-time notifications (Socket.io)
- Email service (Nodemailer)
- Caching dengan Redis
- Background jobs untuk email/processing
- Admin dashboard API
- Analytics endpoints
- API documentation (Swagger)
- Comprehensive testing
- Rate limiting
- Security hardening

**Technical Stack**:
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Redis caching
- Socket.io
- Cloudinary
- Nodemailer
- Bull queue
- Jest + Supertest

---

### Hari 288-295: Project 2 - Social Media Backend API

**Project**: Social Media Platform API (Instagram/Twitter-like)

**Features to implement**:

**Day 288-289: User System**
- User authentication & authorization
- User profiles (bio, avatar, cover photo)
- Follow/unfollow system
- Followers & following lists
- Profile privacy settings
- Account verification
- Block/unblock users

**Day 290-291: Posts & Feed**
- Create posts (text, images, videos)
- Like/unlike posts
- Comment system (nested comments)
- Share/repost functionality
- User feed (following's posts)
- Explore feed (trending)
- Post privacy (public, followers, private)
- Hashtags & mentions

**Day 292-293: Real-time & Messaging**
- Real-time notifications (Socket.io)
- Direct messaging (one-on-one)
- Group chats
- Message read receipts
- Typing indicators
- Online/offline status
- Message search
- Media messages

**Day 294-295: Advanced Features**
- Stories feature (24h expiry)
- Save posts (bookmarks)
- Search (users, posts, hashtags)
- Trending hashtags
- User suggestions (who to follow)
- Content moderation (report system)
- Analytics (post views, engagement)
- API rate limiting
- Caching strategy
- Full-text search
- Image/video processing jobs
- Comprehensive testing
- API documentation
- Performance optimization

**Technical Stack**:
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT + Refresh Tokens
- Socket.io untuk real-time
- Redis (caching & pub/sub)
- Cloudinary (media storage)
- Bull (job queues)
- Full-text search
- Comprehensive testing

---

### Hari 296-300: Code Review, Optimization & Documentation

**Day 296-297: Code Review & Refactoring**
- Review both projects
- Code quality improvements
- Performance optimization
- Security audit
- Remove code smells
- Improve error handling
- Add missing validations

**Day 298: Testing & Coverage**
- Increase test coverage
- Add missing tests
- Integration tests
- Load testing introduction
- Fix failing tests
- Test edge cases

**Day 299: Documentation**
- Complete API documentation
- README files
- Architecture diagrams
- Database schemas
- Deployment guides
- Environment setup guides
- Postman collections
- Code comments

**Day 300: Deployment Preparation**
- Environment configurations
- Production optimizations
- Logging setup
- Monitoring setup
- CI/CD basics (GitHub Actions intro)
- Docker deployment ready
- Security checklist
- Performance checklist

---

## 🎉 Selamat! Fase 3 Selesai!

Anda telah menguasai:
- ✅ Node.js fundamentals & core modules
- ✅ Express.js framework (basic to advanced)
- ✅ MongoDB & Mongoose ODM
- ✅ RESTful API design & best practices
- ✅ Authentication & Authorization (JWT, Sessions, RBAC)
- ✅ Security best practices (CORS, Helmet, Rate limiting)
- ✅ Error handling & validation
- ✅ Testing backend applications
- ✅ Real-time features (WebSockets, Socket.io)
- ✅ Advanced topics (Caching, Email, File Upload, Background Jobs)
- ✅ Microservices architecture basics
- ✅ Docker containerization
- ✅ API documentation
- ✅ Production-ready backend development

**Skill Level**: Anda sekarang bisa build production-ready backend APIs dengan Node.js dan Express!

**Portfolio Pieces dari Fase 3**:
1. E-Commerce Backend API (Complete marketplace backend)
2. Social Media Backend API (Real-time social platform)
3. Microservices Demo System (Scalable architecture)

**Next Step**: Fase 4 akan fokus pada Next.js untuk full-stack development, menggabungkan semua skill frontend dan backend yang sudah dipelajari!

**Skills yang sudah dikuasai sampai Fase 3**:
- Frontend: JavaScript, TypeScript, React (Fase 1-2)
- Backend: Node.js, Express, MongoDB (Fase 3)
- Ready untuk: Full-stack development dengan Next.js! 🚀
