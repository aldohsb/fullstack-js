# Kurikulum Belajar Web Development: Fase 1
## Hari 1-100: Fundamental JavaScript & DOM Manipulation

buatkan panduan dan file lengkap proyek di bawah ini, 
judul 


lengkapi code dengan banyak komentar untuk menjelaskan setiap baris code untuk belajar.
sertakan pembahasan pelajaran teknik yang dibahas di atas, pembahasan level beginner, pakai bahasa awam.
tambahkan tips trik industri terkait materi jika ada, tambahkan tanya jawab pendalaman materi.
proyek jangan terlalu rumit, yang simple saja, fokuskan pelajaran teknik yang disebutkan diatas

UI/UX standart profesional, designer grade.
Terapkan modular programming, dan setiap file di tulis di masing-masing artifact agar mudah di copy.
gunakan syntax code terbaru 2026, jangan pakai yang sudah deprecated.
sertakan code bash touch mkdir untuk membuat struktur file.

tambahkan artifact khusus berisi pembahasan kode proyek, code penting yang buat pemula bingung, mengapa code tersebut digunakan, apa logikanya, untuk apa dan mengapa.

## Minggu 1: Pengenalan JavaScript

### Hari 1: Perkenalan dengan JavaScript & Setup Environment
* Apa itu JavaScript dan kegunaannya
* Instalasi Node.js dan VS Code
* Console.log pertama dan menjalankan JavaScript di browser

**Project terkait**: Hello World Interactive
- Buat file HTML sederhana yang menampilkan alert "Hello World" saat halaman dibuka
- Tambahkan button yang ketika diklik menampilkan nama Anda di console
- Gunakan prompt() untuk menanyakan nama user dan tampilkan di halaman

### Hari 2: Variabel dan Tipe Data
* Deklarasi variabel (var, let, const)
* Tipe data primitif (string, number, boolean, undefined, null)
* Operator aritmatika dasar

**Project terkait**: Kalkulator Sederhana (Console)
- Buat program kalkulator sederhana yang bisa melakukan penjumlahan, pengurangan, perkalian, dan pembagian
- Gunakan prompt() untuk input angka dari user
- Tampilkan hasil di console dan di alert

### Hari 3: String Manipulation
* String methods (length, toUpperCase, toLowerCase, slice, substring)
* Template literals
* String concatenation

**Project terkait**: Text Transformer
- Buat halaman web dengan textarea input
- Button untuk mengubah text menjadi uppercase, lowercase, atau reverse
- Tampilkan jumlah karakter dan kata
- Tambahkan fitur untuk menghapus spasi berlebih

### Hari 4: Numbers dan Math Object
* Number methods (toFixed, parseInt, parseFloat)
* Math object (Math.random, Math.floor, Math.ceil, Math.round)
* NaN dan Infinity

**Project terkait**: Dice Roller Game
- Simulasi melempar dadu dengan Math.random()
- Button untuk roll dadu dan tampilkan hasilnya dengan animasi sederhana (ganti angka beberapa kali)
- Simpan history 10 lemparan terakhir
- Hitung berapa kali muncul angka tertentu

### Hari 5: Operators dan Comparisons
* Comparison operators (==, ===, !=, !==, >, <, >=, <=)
* Logical operators (&&, ||, !)
* Ternary operator

**Project terkait**: Age Calculator & Validator
- Input tanggal lahir dan hitung umur user
- Validasi apakah user sudah cukup umur (18+) untuk mendaftar
- Tampilkan pesan berbeda berdasarkan range umur (anak-anak, remaja, dewasa, lansia)
- Hitung berapa hari lagi sampai ulang tahun berikutnya

### Hari 6: Conditional Statements
* If, else if, else
* Switch statements
* Truthy dan falsy values

**Project terkait**: Grade Calculator
- Input nilai ujian (0-100)
- Konversi ke grade (A, B, C, D, E)
- Tampilkan status lulus/tidak lulus
- Berikan rekomendasi belajar berdasarkan nilai
- Tambahkan validasi input

### Hari 7: Review Minggu 1 & Mini Project
* Review semua konsep minggu 1
* Best practices dalam menulis JavaScript

**Project terkait**: Personal Info Form Validator
- Form dengan multiple input (nama, email, umur, password)
- Validasi setiap field dengan kondisi yang berbeda
- Tampilkan error message yang spesifik untuk setiap kesalahan
- Jika semua valid, tampilkan summary info user
- Gunakan styling CSS untuk membuat form menarik

---

## Minggu 2: Control Flow & Functions

### Hari 8: Loops - For Loop
* For loop syntax
* Loop iteration dan counter
* Break dan continue

**Project terkait**: Multiplication Table Generator
- Input angka dan generate tabel perkalian 1-10
- Tampilkan dalam format tabel HTML
- Tambahkan option untuk memilih range (misal 1-5, 1-15)
- Highlight hasil perkalian yang genap dengan warna berbeda

### Hari 9: Loops - While & Do While
* While loop
* Do while loop
* Infinite loops dan cara menghindarinya

**Project terkait**: Number Guessing Game
- Program mengenerate random number 1-100
- User menebak angka tersebut
- Berikan hint "terlalu tinggi" atau "terlalu rendah"
- Hitung berapa kali percobaan user
- Tambahkan difficulty level (easy: 1-50, medium: 1-100, hard: 1-1000)

### Hari 10: Functions - Basic
* Function declaration
* Function expression
* Parameters dan arguments
* Return statement

**Project terkait**: Temperature Converter
- Function untuk convert Celsius ke Fahrenheit dan sebaliknya
- Function untuk convert ke Kelvin
- UI dengan input dan radio button untuk memilih konversi
- Tampilkan formula yang digunakan
- History converter terakhir

### Hari 11: Functions - Advanced
* Default parameters
* Rest parameters
* Arrow functions

**Project terkait**: Shopping Cart Calculator
- Function untuk menambah item dengan harga
- Function untuk menghitung subtotal, tax (10%), dan total
- Function untuk apply discount code
- Function untuk format currency (Rupiah)
- Tampilkan breakdown biaya dengan detail

### Hari 12: Scope & Hoisting
* Global scope vs local scope
* Block scope
* Hoisting concept
* Lexical scope

**Project terkait**: Scope Visualizer Game
- Buat mini game/quiz yang menguji pemahaman scope
- Tampilkan code snippet dan user harus tebak output
- Berikan penjelasan kenapa outputnya seperti itu
- 10 soal dengan tingkat kesulitan bertahap
- Scoring system

### Hari 13: Arrays - Basics
* Array creation dan initialization
* Array indexing
* Array length
* Push, pop, shift, unshift methods

**Project terkait**: Todo List (Version 1)
- Tambah task baru ke dalam list
- Hapus task dari list
- Tampilkan semua tasks
- Clear all tasks
- Counter untuk jumlah tasks
- Gunakan array untuk menyimpan tasks

### Hari 14: Review Minggu 2 & Mini Project
* Review functions dan loops
* Best practices

**Project terkait**: Simple Calculator (UI Version)
- Buat kalkulator dengan UI buttons
- Support operasi +, -, ×, ÷
- Display untuk menampilkan input dan hasil
- Clear button dan delete button
- History perhitungan terakhir
- Keyboard support

---

## Minggu 3: Arrays & Array Methods

### Hari 15: Array Methods - Part 1
* forEach method
* map method
* filter method

**Project terkait**: Student Grade Manager
- Array berisi object students dengan nama dan nilai
- Tampilkan semua students dalam tabel
- Filter students yang lulus (nilai >= 70)
- Map untuk menambahkan grade letter
- Hitung rata-rata nilai kelas

### Hari 16: Array Methods - Part 2
* find dan findIndex
* some dan every
* includes

**Project terkait**: Product Search & Filter
- Array produk dengan nama, kategori, dan harga
- Search bar untuk cari produk by nama
- Filter by kategori (elektronik, fashion, makanan)
- Filter by price range
- Tampilkan "produk tidak ditemukan" jika hasil kosong

### Hari 17: Array Methods - Part 3
* reduce method
* sort method
* reverse method

**Project terkait**: Expense Tracker
- Tambah expense dengan kategori dan jumlah
- Tampilkan list semua expenses
- Hitung total expense dengan reduce
- Sort by jumlah (terbesar/terkecil)
- Group expenses by kategori dan tampilkan total per kategori

### Hari 18: Array Methods - Part 4
* slice dan splice
* concat dan join
* flat dan flatMap

**Project terkait**: Playlist Manager
- Array lagu dengan judul, artis, dan durasi
- Tambah/hapus lagu dari playlist
- Reorder lagu (pindahkan posisi)
- Hitung total durasi playlist
- Split playlist menjadi 2 bagian
- Merge dengan playlist lain

### Hari 19: Array Destructuring
* Array destructuring syntax
* Swapping variables
* Rest operator dalam destructuring

**Project terkait**: Coordinate Tracker
- Simpan koordinat (x, y) dalam array
- Destructure untuk mendapatkan x dan y
- Calculate distance antara 2 titik
- Swap posisi 2 titik
- Tampilkan visualisasi sederhana di canvas

### Hari 20: 2D Arrays & Nested Arrays
* Creating 2D arrays
* Accessing nested arrays
* Looping through 2D arrays

**Project terkait**: Tic Tac Toe Game
- Grid 3x3 menggunakan 2D array
- 2 player (X dan O) bermain bergantian
- Check pemenang (horizontal, vertikal, diagonal)
- Reset game
- Highlight winning combination
- Tampilkan giliran player

### Hari 21: Review Minggu 3 & Mini Project
* Review semua array methods
* Array best practices

**Project terkait**: Movie Collection Manager
- Array movies dengan title, year, genre, rating
- Tambah, edit, hapus movie
- Search by title
- Filter by genre dan year
- Sort by rating atau year
- Statistik: total movies, average rating, genre terpopuler
- Export data sebagai string (JSON format preview)

---

## Minggu 4: Objects & Object Methods

### Hari 22: Objects - Basics
* Object creation (literal notation)
* Object properties dan values
* Accessing properties (dot vs bracket notation)
* Adding dan deleting properties

**Project terkait**: User Profile Card
- Object untuk menyimpan user data (name, age, email, bio, hobbies array)
- Tampilkan profile card dengan styling
- Button untuk edit setiap field
- Validasi input sebelum update
- Toggle dark/light theme untuk card

### Hari 23: Objects - Methods
* Object methods
* this keyword
* Method shorthand

**Project terkait**: Bank Account Simulator
- Object account dengan balance, owner, transactions array
- Method deposit() untuk menambah saldo
- Method withdraw() untuk tarik tunai (cek saldo cukup)
- Method getBalance() untuk lihat saldo
- Method getTransactionHistory()
- Tampilkan statement dengan formatting yang rapi

### Hari 24: Object Iteration
* for...in loop
* Object.keys(), Object.values(), Object.entries()
* Looping through object properties

**Project terkait**: Restaurant Menu Display
- Object menu dengan kategori (appetizers, main course, desserts)
- Setiap item punya nama, price, description
- Tampilkan menu grouped by kategori
- Calculate total price jika pesan semua items
- Search menu item
- Sort by price dalam setiap kategori

### Hari 25: Object Destructuring
* Object destructuring syntax
* Nested object destructuring
* Renaming variables

**Project terkait**: Weather Data Display
- Object weather dengan data (temp, humidity, wind speed, location, forecast)
- Destructure untuk extract data
- Tampilkan dalam format card yang menarik
- Convert temperature unit (C to F)
- Mock data untuk beberapa kota, switch between cities

### Hari 26: Spread & Rest Operator
* Spread operator untuk objects dan arrays
* Rest operator
* Shallow copy vs deep copy

**Project terkait**: Recipe Combiner
- Multiple recipe objects dengan ingredients array
- Merge recipes dengan spread operator
- Create new recipe variant dengan sebagian ingredients
- Clone recipe dan modify
- Compare 2 recipes (common ingredients)

### Hari 27: JSON & Data Storage
* JSON.stringify() dan JSON.parse()
* Working with JSON data
* Introduction to localStorage

**Project terkait**: Notes App dengan LocalStorage
- Tambah, edit, hapus notes
- Setiap note punya title, content, timestamp
- Save ke localStorage
- Load dari localStorage saat page refresh
- Search notes
- Export semua notes sebagai JSON file (download simulation)

### Hari 28: Review Minggu 4 & Mini Project
* Review objects dan JSON
* Data structure best practices

**Project terkait**: Contact Manager
- CRUD operations untuk contacts (name, phone, email, address)
- Search dan filter contacts
- Sort alphabetically
- Data persisted di localStorage
- Import/export contacts (JSON)
- Validation untuk phone dan email format
- Group contacts by first letter (A, B, C, ...)

---

## Minggu 5-6: DOM Manipulation (Part 1)

### Hari 29: Introduction to DOM
* Apa itu DOM (Document Object Model)
* DOM tree structure
* window dan document object
* Inspecting DOM di browser DevTools

**Project terkait**: DOM Explorer Tool
- Tampilkan informasi tentang current page (title, URL, domain)
- Count total elements, links, images
- List semua heading (h1-h6)
- Button untuk change document title
- Display window size dan viewport info

### Hari 30: Selecting Elements
* getElementById
* getElementsByClassName
* getElementsByTagName
* querySelector dan querySelectorAll

**Project terkait**: Element Highlighter
- Input untuk CSS selector
- Highlight semua elements yang match selector
- Show count berapa element ditemukan
- Display properties dari selected elements (tagName, id, class)
- Clear highlights button

### Hari 31: Manipulating Content
* innerHTML, textContent, innerText
* Perbedaan antara ketiganya
* createElement dan createTextNode

**Project terkait**: Dynamic Content Generator
- Form untuk input HTML content
- Preview area yang menampilkan hasil
- Toggle antara innerHTML dan textContent
- Button untuk append, prepend, atau replace content
- Character dan word counter

### Hari 32: Manipulating Attributes
* getAttribute dan setAttribute
* removeAttribute
* classList (add, remove, toggle, contains)
* data attributes

**Project terkait**: Image Gallery dengan Lightbox
- Grid images (6-8 images)
- Click image untuk open lightbox
- Lightbox dengan full-size image
- Navigation (prev/next) dalam lightbox
- Close lightbox button
- Add/remove images dynamically

### Hari 33: Manipulating Styles
* style property
* getComputedStyle
* Inline styles vs classes
* CSS custom properties (variables) dari JavaScript

**Project terkait**: CSS Style Editor
- Panel kontrol dengan sliders dan color pickers
- Real-time preview box
- Control background color, text color, font size, padding, border
- Generate CSS code dari settings
- Save dan load style presets

### Hari 34: Creating & Removing Elements
* createElement
* appendChild, append, prepend
* insertBefore, insertAdjacentElement
* removeChild, remove

**Project terkait**: Dynamic List Builder
- Add item ke list dengan animation
- Remove item dengan confirm dialog
- Reorder items (move up/down buttons)
- Duplicate item
- Clear all items
- Export list sebagai HTML

### Hari 35: Traversing the DOM
* parentElement, parentNode
* children, childNodes
* firstElementChild, lastElementChild
* nextElementSibling, previousElementSibling
* closest()

**Project terkait**: Family Tree Visualizer
- HTML structure merepresentasikan family tree
- Click person untuk highlight ancestors
- Show siblings
- Show descendants
- Display relationship between 2 selected persons
- Visual representation dengan connecting lines

### Hari 36-37: Event Handling - Basics
* addEventListener dan removeEventListener
* Event types (click, dblclick, mouseenter, mouseleave)
* Event object dan properties-nya
* preventDefault dan stopPropagation

**Project terkait**: Interactive Button Collection
- Multiple buttons dengan event handlers berbeda
- Click counter untuk setiap button
- Double click untuk reset counter
- Right click untuk show context menu custom
- Hover effects dengan mouse events
- Log semua events ke sidebar

### Hari 38-39: Event Handling - Advanced
* Event delegation
* Event bubbling dan capturing
* KeyboardEvent (keydown, keyup, keypress)
* Form events (submit, focus, blur, change)

**Project terkait**: Keyboard Shortcut Manager
- Register custom keyboard shortcuts
- Display cheat sheet semua shortcuts
- Execute actions based on shortcuts (misal: Ctrl+S untuk save, Ctrl+N untuk new)
- Show pressed keys visualization
- Disable/enable shortcuts
- Conflict detection untuk shortcuts yang sama

### Hari 40-41: Forms & Validation
* Form elements (input, select, textarea, checkbox, radio)
* Getting dan setting form values
* Form validation
* FormData API

**Project terkait**: Advanced Registration Form
- Multiple step form (3-4 steps)
- Validation real-time untuk setiap field
- Password strength meter
- Email format validation
- Confirm password match
- Terms & conditions checkbox
- Progress indicator
- Review step sebelum submit
- Custom error messages

### Hari 42: Review Minggu 5-6 & Project
* Review DOM manipulation dan events

**Project terkait**: Task Manager App (Enhanced Todo)
- Add tasks dengan category dan priority
- Edit tasks inline
- Mark as complete dengan checkbox
- Filter (all, active, completed)
- Sort by priority atau date
- Search tasks
- LocalStorage persistence
- Statistics (total, completed, pending)
- Drag and drop untuk reorder (optional, atau pakai buttons)

---

## Minggu 7-8: Advanced JavaScript Concepts

### Hari 43: Callback Functions
* Pengertian callback
* Synchronous vs asynchronous callbacks
* Higher-order functions

**Project terkait**: Timer & Callback Demonstrator
- Set multiple timers dengan callbacks berbeda
- Visual countdown untuk setiap timer
- Cancel timer sebelum complete
- Chain callbacks (timer 1 selesai → start timer 2)
- Log execution order untuk demonstrate async behavior

### Hari 44-45: Array Higher-Order Functions Review
* Deep dive: map, filter, reduce
* Chaining array methods
* Practical use cases

**Project terkait**: E-commerce Product Filter
- Array products dengan properties lengkap
- Multiple filters (category, price range, rating, in stock)
- Sort options (price, rating, name)
- Search by keyword
- Calculate dan display filtered results statistics
- Shopping cart dengan total calculation
- Apply discount codes

### Hari 46: setTimeout & setInterval
* setTimeout usage
* setInterval usage
* Clearing timers
* Issues dengan closure di timers

**Project terkait**: Pomodoro Timer
- 25 min work timer, 5 min break
- Start, pause, resume, reset
- Sound notification saat timer selesai
- Cycle counter (berapa pomodoro sudah completed)
- Customizable durations
- Visual progress (circular atau linear)

### Hari 47-48: Asynchronous JavaScript - Promises
* Introduction to Promises
* Creating promises
* then(), catch(), finally()
* Promise.all(), Promise.race()

**Project terkait**: Fake API Data Fetcher
- Simulate API calls dengan Promises dan setTimeout
- Fetch multiple data sources
- Loading states untuk setiap fetch
- Error handling dengan retry option
- Display fetched data
- Race condition demonstration

### Hari 49-50: Async/Await
* async function declaration
* await keyword
* Error handling dengan try/catch
* async/await vs promises

**Project terkait**: Weather App dengan Mock API
- Async function untuk fetch weather data
- Search by city name
- Loading spinner saat fetch
- Error handling (city not found)
- Display current weather dan forecast
- Save favorite cities
- Auto-refresh data setiap X minutes

### Hari 51: Fetch API
* fetch() basics
* Working dengan JSON responses
* HTTP methods (GET, POST, PUT, DELETE)
* Headers dan request options

**Project terkait**: Public API Explorer
- List public APIs yang bisa digunakan
- Fetch data dari API pilihan (misal: JSONPlaceholder)
- Display response dalam format readable
- Try different HTTP methods
- Request/response inspector
- Save API responses

### Hari 52-53: Working with Real APIs
* Using public APIs (JSONPlaceholder, OpenWeatherMap, dll)
* API keys dan authentication
* Rate limiting
* CORS basics

**Project terkait**: GitHub User Finder
- Search GitHub users by username
- Display user profile (avatar, bio, stats)
- List repositories dengan pagination
- View repository details (stars, forks, language)
- Follow/Unfollow simulation
- Recent activity preview

### Hari 54-55: Error Handling
* try...catch...finally
* Error object
* Custom errors
* Throwing errors

**Project terkait**: Robust Form Validator
- Complex form dengan multiple validations
- Custom error classes untuk berbagai error types
- Comprehensive error messages
- Error logging system
- Retry mechanism untuk async operations
- Global error handler
- Error statistics dashboard

### Hari 56: Review Minggu 7-8 & Project
* Review async JavaScript

**Project terkait**: Movie Database App
- Fetch movies dari OMDB API atau TheMovieDB
- Search movies by title
- Display search results dengan poster
- View movie details (cast, plot, ratings)
- Watchlist feature (localStorage)
- Pagination untuk results
- Loading states dan error handling
- Recently searched movies

---

## Minggu 9-10: ES6+ Features

### Hari 57: Let, Const & Arrow Functions Review
* Block scope deep dive
* Arrow function nuances
* Implicit return

**Project terkait**: Code Converter Tool
- Input JavaScript code dengan var dan functions
- Convert to modern ES6+ (let/const, arrow functions)
- Syntax highlighter
- Show differences side by side
- Best practices suggestions

### Hari 58: Template Literals Advanced
* Multi-line strings
* Expression interpolation
* Tagged templates

**Project terkait**: Email Template Generator
- Form untuk input email data (receiver, subject, body)
- Template dengan placeholders
- Preview email dengan interpolated values
- Multiple template options
- Export sebagai HTML
- Variable insertion helper

### Hari 59: Default Parameters & Rest/Spread
* Default parameter patterns
* Rest parameters in depth
* Spread operator use cases

**Project terkait**: Function Parameter Playground
- Interactive demos untuk various parameter types
- Test function dengan different arguments
- Visualize rest parameters
- Spread operator demonstrations
- Compare dengan arguments object
- Real-world examples

### Hari 60: Destructuring Deep Dive
* Complex destructuring patterns
* Destructuring dengan default values
* Nested destructuring
* Parameter destructuring

**Project terkait**: Data Transformer
- Input complex nested objects/arrays
- Apply destructuring patterns
- Transform data structure
- Generate destructuring code
- Side-by-side comparison
- Common patterns library

### Hari 61-62: Enhanced Object Literals
* Property shorthand
* Method shorthand
* Computed property names
* Object.assign()

**Project terkait**: Object Builder Tool
- Visual interface untuk build objects
- Add properties dengan different types
- Computed property names
- Method definitions
* Object merging dengan Object.assign()
- Generate object literal code
- Preview object structure

### Hari 63: Classes - Basics
* Class declaration
* Constructor method
* Class methods
* Instantiation dengan new keyword

**Project terkait**: Library Book System
- Book class dengan properties (title, author, ISBN, available)
- Methods untuk checkout dan return
- Library class untuk manage multiple books
- Add, remove, find books
- Display all books
- Search dan filter functionality

### Hari 64-65: Classes - Advanced
* Inheritance dengan extends
* super keyword
* Static methods
* Getters dan setters

**Project terkait**: Vehicle Management System
- Base Vehicle class
- Extended classes (Car, Motorcycle, Truck)
- Each dengan properties dan methods spesifik
- Static methods untuk utility functions
- Getters/setters untuk computed properties
- Fleet manager untuk manage all vehicles
- Generate vehicle reports

### Hari 66: Modules (ES6 Import/Export)
* Export dan import syntax
* Named exports vs default exports
* Organizing code dengan modules
* Module bundling concept

**Project terkait**: Modular Calculator App
- Pisahkan operations ke different modules
- Basic operations module
- Scientific operations module
- UI module terpisah
- Main app file yang import all modules
- Demonstrate module dependencies
- Build simple bundling simulation

### Hari 67-68: Symbols & Iterators
* Symbol type
* Well-known symbols
* Iterators dan iterable protocol
* Generators (basic introduction)

**Project terkait**: Custom Collection Class
- Create collection class dengan custom iterator
- Implement Symbol.iterator
- forEach, map, filter methods
- Generator function untuk iteration
- Compare dengan native arrays
- Lazy evaluation demo

### Hari 69: Maps & Sets
* Map basics (set, get, has, delete)
* WeakMap
* Set basics (add, has, delete)
* WeakSet
* Use cases untuk Map vs Object

**Project terkait**: Unique Username Validator
- Set untuk store usernames
- Check uniqueness
- Map untuk store username → user data
- Display statistics
- Performance comparison dengan arrays/objects
- Weak versions demonstration

### Hari 70: Review Minggu 9-10 & Project
* Review ES6+ features

**Project terkait**: Quiz App dengan Modern JavaScript
- Class-based architecture
- Question dan Quiz classes
- Multiple choice dan true/false questions
- Timer untuk setiap question
- Score calculation dengan different logic
- High scores dengan Map
- Results statistics
- Review answers
- Categories dengan Symbol
- LocalStorage untuk save progress

---

## Minggu 11-12: Browser APIs & Storage

### Hari 71-72: LocalStorage Deep Dive
* localStorage vs sessionStorage
* Storage events
* Limitations dan best practices
* Data serialization strategies

**Project terkait**: Settings Manager
- App settings dengan multiple options
- Save/load dari localStorage
- Default settings
- Reset to defaults
- Export/import settings
- Versioning untuk settings
- Migration strategy simulation
- Settings change notifications

### Hari 73: Cookies
* Creating dan reading cookies
* Cookie attributes (expires, path, domain)
* Cookie limitations
* HttpOnly dan Secure flags (theory)

**Project terkait**: Cookie Consent Manager
- Cookie banner dengan accept/reject
- Different cookie categories (necessary, analytics, marketing)
- Granular control untuk each category
- Store preferences di cookie
- Cookie policy viewer
- Expire cookies demo
- Cookie list viewer

### Hari 74-75: Geolocation API
* Getting user location
* Position coordinates
* Error handling
* watchPosition untuk tracking

**Project terkait**: Location Tracker
- Get current location dengan button
- Display coordinates (latitude, longitude)
- Show location di embedded map (atau coordinate display)
- Calculate distance between 2 points
- Track movement (watchPosition)
- Location history
- Privacy controls

### Hari 76: Notification API
* Requesting notification permission
* Creating notifications
* Notification options
* Click events

**Project terkait**: Reminder App
- Set reminders dengan title dan time
- Browser notification saat reminder time
- Snooze functionality
- Recurring reminders
- Permission handling
- Notification history
- Different notification sounds simulation

### Hari 77-78: Drag & Drop API
* Draggable elements
* Drag events (dragstart, dragover, drop)
* DataTransfer object
* Drag feedback dan styling

**Project terkait**: Kanban Board
- Multiple columns (Todo, In Progress, Done)
- Drag tasks between columns
- Add new tasks
- Edit task details
- Delete tasks
- Reorder tasks dalam column
- Save board state
- Visual feedback saat dragging

### Hari 79: Canvas API Basics
* Creating canvas element
* 2D context
* Drawing shapes (rectangles, circles, paths)
* Colors dan styles

**Project terkait**: Drawing App
- Canvas untuk drawing
- Different tools (pen, line, rectangle, circle)
- Color picker
- Brush size control
- Eraser
- Clear canvas
- Save drawing sebagai image

### Hari 80-81: Canvas Animation
* requestAnimationFrame
* Animation loops
* Moving objects
* Collision detection basics

**Project terkait**: Bouncing Balls Animation
- Multiple balls dengan random colors dan sizes
- Balls bounce off walls
- Gravity effect
- Click untuk add new ball
- Pause/resume animation
- Speed control
- Reset button

### Hari 82: File API
* Reading files dengan FileReader
* File input handling
* Drag and drop files
* File types dan validation

**Project terkait**: File Uploader & Previewer
- Drag and drop zone
- Or click to select files
- Multiple file upload
- Preview untuk images
- Show file details (name, size, type)
- Remove files sebelum upload
- Progress indicator (simulated)
- File type validation

### Hari 83: Clipboard API
* Reading from clipboard
* Writing to clipboard
* Permissions
* Text dan images

**Project terkait**: Clipboard Manager
- Display clipboard content
- Copy text to clipboard dengan button
- Copy formatted HTML
- Copy multiple items history
- Paste area untuk test
- Clear clipboard
- Format converter (plain text ↔ HTML)

### Hari 84: Review Minggu 11-12 & Project
* Review browser APIs

**Project terkait**: Note Taking App dengan Rich Features
- Create, edit, delete notes
- Rich text editing area
- Auto-save ke localStorage
- Export notes sebagai file
- Import notes dari file
- Drag and drop untuk reorder
- Copy note content
- Search notes
- Tag system
- Filter by tags
- Dark mode toggle (saved in localStorage)
- Backup to clipboard
- Browser notifications untuk reminders

---

## Minggu 13-14: Advanced DOM & Performance

### Hari 85: Virtual DOM Concept
* Pengertian virtual DOM
* Reconciliation
* Why frameworks use virtual DOM
* Diffing algorithms

**Project terkait**: Mini Virtual DOM Implementation
- Simple virtual DOM tree representation
- createElement function
- render function
- Update mechanism
- Diff algorithm (basic)
- Patch real DOM
- Performance comparison dengan direct manipulation

### Hari 86-87: Performance Optimization
* Debouncing vs Throttling
* Lazy loading
* Code splitting concepts
* Memory leaks prevention

**Project terkait**: Performance Optimizer Demo
- Showcase debouncing (search input)
- Showcase throttling (scroll events)
- Image lazy loading implementation
- Infinite scroll
- Performance metrics display
- Memory leak examples dan fixes
- Before/after comparisons

### Hari 88: Intersection Observer API
* Observing element visibility
* Observer options (threshold, root margin)
* Use cases

**Project terkait**: Lazy Image Gallery
- Grid images (loaded lazily)
- Placeholder saat loading
- Fade in effect saat loaded
- Loading progress indicator
- Statistics (loaded vs total)
- Scroll to top button (appears dengan observer)
- Infinite scroll implementation

### Hari 89: Mutation Observer API
* Observing DOM changes
* Configuration options
* Use cases

**Project terkait**: DOM Change Logger
- Monitor specific element untuk changes
- Log all mutations (added, removed, attributes changed)
- Timestamp untuk each change
- Filter by mutation type
- Pause/resume monitoring
- Export log
- Real-time DOM tree visualizer

### Hari 90-91: Web Workers
* What are Web Workers
* Creating workers
* Communication dengan postMessage
* Use cases (heavy computations)

**Project terkait**: Prime Number Calculator
- Calculate prime numbers up to N
- Run calculation di Web Worker
- Progress updates dari worker
- Cancel calculation
- Compare performance (dengan vs tanpa worker)
- UI remains responsive
- Display results
- Multiple workers untuk different tasks

### Hari 92: Service Workers & PWA Intro
* Service Worker lifecycle
* Caching strategies
* Offline functionality
* PWA basics

**Project terkait**: Offline-Capable Todo App
- Todo app dengan service worker
- Cache static assets
- Offline functionality
- Sync saat online
- Install prompt (PWA)
- Offline indicator
- Background sync simulation

### Hari 93-94: IndexedDB
* Introduction to IndexedDB
* Object stores
* Transactions
* Queries dan indexes

**Project terkait**: Blog Post Manager (Offline)
- Create blog posts dengan title, content, date
- Store di IndexedDB
- CRUD operations
- Search posts
- Tag system dengan indexes
- Export/import data
- Works offline
- Statistics dashboard

### Hari 95: Web Animations API
* animate() method
* Keyframe animations
* Animation controls (play, pause, reverse)
* Timeline dan playback rate

**Project terkait**: Animation Showcase
- Multiple animated elements
- Control panel (play, pause, reverse, speed)
- Different easing functions
- Keyframe visualizer
- Create custom animations
- Chaining animations
- Interactive demonstrations

### Hari 96-97: Regular Expressions
* Regex patterns dan syntax
* Common patterns
* test(), match(), replace()
* Regex flags

**Project terkait**: Regex Tester & Validator
- Input untuk regex pattern
- Input untuk test string
- Highlight matches
- Common patterns library (email, phone, URL)
- Regex explainer (breakdown pattern)
- Replace functionality
- Validation examples
- Cheat sheet reference

### Hari 98: Review Minggu 13-14
* Review advanced topics

**Project terkait**: Form Validation Library
- Reusable validation functions
- Multiple validation rules
- Custom error messages
- Async validation (email uniqueness check)
- Real-time validation
- Cross-field validation
- Regex-based validators
- Documentation dan examples

### Hari 99-100: Final Project Fase 1
* Combine all learned concepts

**Project terkait**: Personal Finance Tracker
- Add income dan expenses dengan categories
- Visual charts (pakai Canvas API)
- Filter by date range dan category
- Monthly reports
- Budget setting dan tracking
- Alerts untuk over-budget
- Export data (CSV format simulation)
- Data persisted di IndexedDB
- Responsive design
- Dark mode
- Search transactions
- Statistics dashboard
- Recurring transactions
- Multi-currency support
- Backup/restore functionality

---

## 🎉 Selamat! Fase 1 Selesai!

Anda telah menguasai:
- ✅ JavaScript fundamentals
- ✅ DOM manipulation
- ✅ Asynchronous programming
- ✅ ES6+ features
- ✅ Browser APIs
- ✅ Performance optimization
- ✅ Data storage solutions

**Next Step**: Fase 2 akan fokus pada TypeScript dan React. Pastikan Anda sudah nyaman dengan semua konsep di Fase 1 sebelum melanjutkan!
