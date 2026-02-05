# Kurikulum Belajar Web Development: Fase 2
## Hari 101-200: TypeScript & React

---

## Minggu 15: Introduction to TypeScript

### Hari 101: TypeScript Setup & Basics
* Apa itu TypeScript dan mengapa menggunakannya
* Install TypeScript (npm install -g typescript)
* tsconfig.json configuration
* Compile TypeScript to JavaScript

**Project terkait**: TypeScript Hello World
- Setup project TypeScript pertama
- Basic types demonstration (string, number, boolean)
- Compile dan run TypeScript code
- Compare compiled JavaScript
- Type annotations examples
- Type inference demonstration

### Hari 102: Basic Types
* Primitive types (string, number, boolean, null, undefined)
* Array types
* Tuple types
* Enum
* Any, unknown, never types

**Project terkait**: Type Playground
- Interactive examples untuk setiap type
- Type annotation practice
- Enum untuk categories (Status, Priority, etc)
- Tuple untuk coordinate pairs
- Error demonstrations (type mismatches)
- Type inference visualizer

### Hari 103: Functions in TypeScript
* Function parameter types
* Return type annotations
* Optional parameters
* Default parameters
* Rest parameters dengan types

**Project terkait**: Typed Calculator Library
- Calculator functions dengan proper types
- Optional parameters untuk precision
- Overloaded functions
- Generic math utilities
- Type-safe error handling
- Documentation dengan JSDoc + types

### Hari 104: Objects & Interfaces
* Object type annotations
* Interface declarations
* Optional properties
* Readonly properties
* Extending interfaces

**Project terkait**: User Management System
- User interface dengan properties (id, name, email, age, address)
- Address interface (nested)
- Optional properties (phoneNumber, bio)
- Readonly id property
- Admin interface extends User
- Array of users dengan type safety
- CRUD functions dengan typed parameters

### Hari 105: Type Aliases & Union Types
* Type aliases
* Union types
* Intersection types
* Literal types
* Type narrowing

**Project terkait**: Payment System
- Payment type alias (CreditCard | PayPal | BankTransfer)
- Each payment method dengan properties berbeda
- Process payment function dengan type narrowing
- Status literal types ("pending" | "completed" | "failed")
- Intersection types untuk combining properties
- Type guards implementation

### Hari 106: Classes in TypeScript
* Class declarations dengan types
* Access modifiers (public, private, protected)
* Readonly modifier
* Parameter properties
* Abstract classes

**Project terkait**: School Management System
- Person abstract class
- Student class extends Person
- Teacher class extends Person
- Private properties (password, salary)
- Protected properties (id)
- Readonly properties (enrollmentDate)
- Class methods dengan proper types
- Static methods

### Hari 107: Review Week 15 & Project
* Review TypeScript basics

**Project terkait**: E-Commerce Product Catalog (TypeScript)
- Product interface (id, name, price, category, stock)
- Category enum
- ProductCatalog class untuk manage products
- Type-safe methods (addProduct, removeProduct, searchByCategory)
- Discount type alias (percentage | fixed amount)
- Calculate total dengan different discount types
- Type guards untuk validation
- Export typed data

---

## Minggu 16: Advanced TypeScript

### Hari 108: Generics - Basics
* Generic functions
* Generic interfaces
* Generic classes
* Generic constraints

**Project terkait**: Generic Data Structure Library
- Generic Stack<T> class
- Generic Queue<T> class
- Generic LinkedList<T> class
- Methods dengan type safety (push, pop, peek)
- Constraints untuk comparable items
- Generic utility functions (swap, reverse)

### Hari 109: Generics - Advanced
* Multiple type parameters
* Generic constraints dengan extends
* keyof operator
* typeof operator
* Indexed access types

**Project terkait**: Advanced Storage Manager
- Generic Storage<T> class
- Get/set methods dengan type safety
- KeyValuePair<K, V> interface
- Extract specific properties dengan keyof
- Utility functions menggunakan typeof
- Type-safe serialization/deserialization

### Hari 110: Utility Types
* Partial, Required, Readonly
* Pick, Omit
* Record, Exclude, Extract
* ReturnType, Parameters

**Project terkait**: Form Builder dengan Utility Types
- BaseForm interface dengan all possible fields
- Partial<Form> untuk updates
- Required<Form> untuk submission
- Pick untuk specific forms (LoginForm, RegisterForm)
- Omit untuk excluding fields
- Record untuk form errors
- Type transformations demonstration

### Hari 111: Type Guards & Type Assertions
* typeof type guards
* instanceof type guards
* Custom type guards (is operator)
* Type assertions
* Non-null assertion operator

**Project terkait**: Shape Calculator
- Shape union type (Circle | Rectangle | Triangle)
- Type guards untuk each shape
- Calculate area dengan proper types
- Custom type guard functions
- Discriminated unions dengan kind property
- Safe type assertions
- Error handling untuk invalid shapes

### Hari 112: Modules & Namespaces
* ES6 modules di TypeScript
* Export/import dengan types
* Declaration files (.d.ts)
* Namespaces
* Ambient declarations

**Project terkait**: Modular Library System
- Math module dengan exported functions
- Types module dengan shared interfaces
- Utilities module
- Main app importing all modules
- Create declaration file untuk external library
- Namespace untuk organizing related code
- Module resolution demonstration

### Hari 113: Decorators (Experimental)
* Class decorators
* Method decorators
* Property decorators
* Parameter decorators
* Decorator factories

**Project terkait**: Logging & Validation Framework
- @Log decorator untuk methods
- @Validate decorator untuk properties
- @Required decorator untuk parameters
- Metadata tracking
- Performance measuring decorator
- Access control decorator
- Compose multiple decorators

### Hari 114: Review Week 16 & Project
* Review advanced TypeScript

**Project terkait**: Task Management API (TypeScript)
- Task interface dengan generics
- TaskManager class dengan generic types
- Utility types untuk task operations
- Type guards untuk task validation
- Decorators untuk logging dan validation
- Module organization
- Complete CRUD operations
- Type-safe error handling
- Export as library dengan declaration files

---

## Minggu 17: React Fundamentals - Setup & JSX

### Hari 115: React Introduction & Setup
* Apa itu React dan Virtual DOM
* Create React App setup
* Project structure
* NPM scripts
* React Developer Tools

**Project terkait**: First React App
- Create React App initialization
- Explore project structure
- Modify App.js
- Simple "Hello React" component
- Inspect dengan React DevTools
- Hot reloading demonstration
- Build production version

### Hari 116: JSX Basics
* JSX syntax dan rules
* Embedding expressions
* JSX attributes
* Children in JSX
* Fragments

**Project terkait**: JSX Playground
- Various JSX syntax examples
- Dynamic content dengan expressions
- Conditional rendering dalam JSX
- Lists rendering
- Styling dengan className dan inline styles
- Event handlers di JSX
- JSX vs HTML differences demonstration

### Hari 117: Components - Function Components
* Function component syntax
* Props basics
* Destructuring props
* Props children
* Default props

**Project terkait**: Profile Card Component
- UserCard component dengan props (name, age, bio, avatar)
- Props destructuring
- Default values untuk missing props
- Children untuk additional content
- Reusable component
- Multiple instances dengan different props
- Props validation (akan improve dengan TypeScript nanti)

### Hari 118: Rendering Lists
* map() untuk rendering arrays
* Key prop importance
* Index as key (why avoid)
* Rendering conditional lists

**Project terkait**: Product List Display
- Array of products
- ProductItem component
- ProductList component
- Unique keys untuk each item
- Conditional rendering (in stock vs out of stock)
- Empty state message
- Filter products demonstration

### Hari 119: Conditional Rendering
* if/else di JavaScript
* Ternary operator di JSX
* Logical && operator
* Switch statements
* Conditional styling

**Project terkait**: Login/Logout Component
- isLoggedIn state
- Show different UI based on login status
- Conditional welcome message
- Show/hide navigation items
- Loading state demonstration
- Error state handling
- Multiple conditions chaining

### Hari 120: Events & Event Handling
* onClick events
* onChange events
* onSubmit events
* Event object
* Preventing default behavior
* Synthetic events

**Project terkait**: Interactive Button Collection
- Multiple button types dengan events
- Click counter
- Form dengan controlled inputs
- Submit handler dengan preventDefault
- Event object exploration
- Pass parameters to event handlers
- Event delegation patterns

### Hari 121: Review Week 17 & Project
* Review React basics dan JSX

**Project terkait**: Simple Blog Post Display
- Array of blog posts (title, content, author, date)
- BlogPost component
- BlogList component
- Click to expand/collapse content
- Like button dengan counter
- Filter by author
- Sort by date
- Search functionality
- Loading state
- Empty state

---

## Minggu 18: React State & Hooks

### Hari 122: useState Hook - Basics
* useState introduction
* State initialization
* Updating state
* State dengan objects
* State dengan arrays

**Project terkait**: Counter App
- Basic counter dengan increment/decrement
- Reset button
- Increment by amount
- Multiple counters
- State persistence visualization
- Async state updates demonstration

### Hari 123: useState - Advanced
* Functional updates
* Lazy initialization
* State batching
* Previous state reference

**Project terkait**: Todo App (React Version)
- Add todos dengan useState
- Toggle todo completion
- Delete todos
- Edit todos inline
- Clear completed
- Functional state updates untuk arrays
- Count active todos

### Hari 124: Forms & Controlled Components
* Controlled inputs
* Handling multiple inputs
* Validation
* Form submission
* Uncontrolled components (ref introduction)

**Project terkait**: Registration Form
- Multiple input fields (text, email, password, select, checkbox)
- Controlled components untuk all inputs
- Real-time validation
- Error messages per field
- Submit handler
- Form reset
- Disable submit jika invalid
- Password strength indicator

### Hari 125-126: useEffect Hook - Basics
* useEffect introduction
* Component lifecycle dengan hooks
* Dependency array
* Cleanup functions
* Multiple useEffects

**Project terkait**: Data Fetcher Component
- Fetch data dari API saat mount
- Loading state
- Error handling
- Display fetched data
- Cleanup untuk abort controller
- Re-fetch dengan button
- Dependency array examples
- Multiple effects untuk different concerns

### Hari 127: useEffect - Advanced
* Infinite loops prevention
* Effect dependencies best practices
* Effect cleanup scenarios
* Async functions dalam effects

**Project terkait**: Real-time Search
- Input field untuk search query
- Debounced API call dengan useEffect
- Loading indicator
- Display results
- Cancel previous requests
- Empty state dan error state
- Search history
- Clear search

### Hari 128: Review Week 18 & Project
* Review useState dan useEffect

**Project terkait**: Weather Dashboard
- Fetch weather data dari API
- Current weather display
- 5-day forecast
- Search by city
- Loading states
- Error handling
- Auto-refresh every 5 minutes
- Favorite cities list
- Temperature unit toggle (C/F)
- useEffect untuk data fetching dan timer
- useState untuk all state management

---

## Minggu 19: More React Hooks & Patterns

### Hari 129: useRef Hook
* useRef basics
* Accessing DOM elements
* Persisting values without re-render
* useRef vs useState
* Forward ref introduction

**Project terkait**: Focus Manager
- Auto-focus input saat mount
- Scroll to element
- Previous value tracking dengan useRef
- Video player controls (play/pause dengan ref)
- Form dengan multiple inputs (focus next on Enter)
- Click outside detector
- Uncontrolled component example

### Hari 130: useContext Hook - Basics
* Context API introduction
* Creating context
* Provider component
* useContext hook
* When to use Context

**Project terkait**: Theme Switcher
- Theme context (light/dark)
- ThemeProvider component
- Multiple components consuming theme
- Toggle theme function di context
- Persisted preference
- Nested components accessing context
- Multiple contexts demonstration

### Hari 131: useContext - Advanced
* Multiple contexts
* Context composition
* Avoiding unnecessary re-renders
* Context best practices

**Project terkait**: Global State Manager
- AuthContext untuk user authentication
- CartContext untuk shopping cart
- SettingsContext untuk app settings
- Multiple providers composition
- Components consuming multiple contexts
- Context value memoization
- Context splitting untuk optimization

### Hari 132: useReducer Hook
* useReducer basics
* Reducer function
* Dispatch actions
* useReducer vs useState
* Complex state logic

**Project terkait**: Todo App dengan useReducer
- Todo state management dengan reducer
- Actions: ADD, REMOVE, TOGGLE, EDIT
- Complex state updates
- Action types constants
- Reducer testing simulation
- Compare dengan useState version
- Dispatch dari nested components

### Hari 133: Custom Hooks
* Creating custom hooks
* Rules of hooks
* Extracting logic ke custom hooks
* Sharing hooks

**Project terkait**: Custom Hooks Library
- useLocalStorage hook
- useToggle hook
- useFetch hook
- useDebounce hook
- useClickOutside hook
- usePrevious hook
- Documentation untuk each hook
- Usage examples

### Hari 134: useMemo & useCallback
* useMemo untuk expensive calculations
* useCallback untuk function memoization
* Dependency arrays
* When to use memoization
* Performance optimization

**Project terkait**: Performance Optimizer Demo
- Expensive calculation component (useMemo)
- Child component dengan callback props (useCallback)
- Re-render counter
- Performance comparison dengan/tanpa optimization
- Dependency array scenarios
- Real-world examples
- DevTools Profiler usage

### Hari 135: Review Week 19 & Project
* Review all hooks

**Project terkait**: Advanced Todo App dengan All Hooks
- useState untuk local state
- useEffect untuk side effects dan persistence
- useContext untuk global state (theme, user)
- useReducer untuk complex todo operations
- useRef untuk input focus
- useMemo untuk filtered/sorted lists
- useCallback untuk optimized callbacks
- Custom hooks (useLocalStorage, useTodos)
- Performance optimized
- Complete features (filter, sort, search, categories)

---

## Minggu 20-21: Component Patterns & Styling

### Hari 136: Component Composition
* Props composition
* Children prop patterns
* Render props
* Slots pattern
* Compound components

**Project terkait**: Reusable Card Component
- Card container component
- Card.Header, Card.Body, Card.Footer subcomponents
- Flexible composition
- Variants (primary, secondary, outlined)
- Size props
- Multiple examples dengan different compositions
- Compound component pattern demonstration

### Hari 137: Higher-Order Components (HOC)
* HOC concept
* Creating HOCs
* Props proxying
* HOC composition
* When to use HOCs vs Hooks

**Project terkait**: Authentication HOC
- withAuth HOC untuk protect routes
- withLoading HOC untuk loading states
- withErrorBoundary HOC
- Compose multiple HOCs
- Compare dengan custom hooks approach
- Real-world usage examples

### Hari 138: Render Props Pattern
* Render props concept
* Function as children
* Using render props
* Render props vs HOC vs Hooks

**Project terkait**: Mouse Tracker
- Component dengan render props untuk mouse position
- Reuse logic di multiple components
- Toggle visibility component dengan render props
- Data fetcher component dengan render props
- Compare patterns side by side

### Hari 139: CSS in React - CSS Modules
* CSS Modules introduction
* Scoped styles
* Composing styles
* Global styles
* Naming conventions

**Project terkait**: Styled Component Library
- Button component dengan CSS Modules
- Card component
- Input component
- Multiple variants
- Composition examples
- Theme variables
- Responsive styles

### Hari 140: CSS in React - Styled Components
* styled-components library
* Creating styled components
* Props-based styling
* Theme provider
* Global styles

**Project terkait**: Theme-able UI Components
- Install styled-components
- Button dengan variants (primary, secondary, danger)
- Props untuk dynamic styling
- Theme provider untuk colors
- Dark mode support
- Responsive components
- Animation dengan styled-components

### Hari 141-142: CSS in React - Tailwind CSS
* Tailwind CSS setup di React
* Utility classes
* Custom configuration
* Responsive design
* Dark mode

**Project terkait**: Modern Dashboard UI
- Setup Tailwind di React project
- Responsive navigation
- Grid layout untuk cards
- Form components
- Dark mode toggle
- Custom colors di config
- Utility classes composition
- Responsive breakpoints

### Hari 143: Component Libraries (Introduction)
* Material-UI (MUI) basics
* Installing dan setup
* Using pre-built components
* Customization
* Theme customization

**Project terkait**: MUI Dashboard
- Install Material-UI
- AppBar dengan navigation
- Drawer sidebar
- Cards dengan MUI components
- Data table
- Forms dengan MUI inputs
- Icons
- Theme customization
- Responsive layout

### Hari 144-145: Forms dengan React Hook Form
* React Hook Form introduction
* useForm hook
* Form validation
* Error handling
* Integration dengan UI libraries

**Project terkait**: Complete Registration Flow
- Install react-hook-form
- Multi-step registration form
- Validation rules
- Custom validation
- Error messages
- Submit handling
- Integration dengan MUI atau custom components
- File upload
- Async validation (username availability)

### Hari 146-147: Form Validation dengan Yup/Zod
* Schema validation
* Yup basics
* Zod introduction
* Integration dengan React Hook Form
* Custom validation rules

**Project terkait**: Advanced Form Validator
- Complex form dengan nested fields
- Yup schema untuk validation
- Conditional validation
- Custom error messages
- Async validation
- Form dengan arrays (dynamic fields)
- Cross-field validation
- Display validation errors

### Hari 148: Animation dengan Framer Motion
* Framer Motion basics
* Motion components
* Variants
* Animation controls
* Gestures

**Project terkait**: Animated UI Components
- Install framer-motion
- Animated cards dengan hover effects
- Page transitions
- List animations (stagger)
- Modal dengan animations
- Drag and drop
- Gesture controls
- Variants untuk complex animations

### Hari 149: Review Week 20-21 & Project
* Review component patterns dan styling

**Project terkait**: E-commerce Product Page
- Product display dengan styled-components
- Image gallery dengan animations
- Add to cart dengan form validation
- Reviews section
- Related products
- Responsive design
- Dark mode support
- Framer Motion animations
- React Hook Form untuk reviews
- Material-UI integration
- Custom hooks untuk cart logic

---

## Minggu 22: React Router & Navigation

### Hari 150: React Router - Basics
* Install React Router
* BrowserRouter setup
* Route component
* Link vs anchor tag
* Navigation

**Project terkait**: Multi-page Website
- Setup React Router
- Home, About, Contact pages
- Navigation bar dengan Links
- 404 Not Found page
- Active link styling
- Browser back/forward button

### Hari 151: React Router - Advanced
* Nested routes
* Dynamic routes dengan params
* useParams hook
* useNavigate hook
* useLocation hook

**Project terkait**: Blog dengan Routing
- Blog list page
- Individual blog post page (dynamic route)
- Author page (nested route)
- Category pages
- useParams untuk get post ID
- Programmatic navigation
- Back button
- Breadcrumbs

### Hari 152: React Router - Route Protection
* Protected routes
* Redirect
* Navigation guards
* Route-based code splitting

**Project terkait**: Authentication Flow
- Public routes (home, login)
- Protected routes (dashboard, profile)
- Redirect to login jika not authenticated
- Redirect to dashboard jika already logged in
- useAuth custom hook
- Route middleware pattern
- Loading state untuk auth check

### Hari 153: URL Query Parameters & Search
* Search params
* useSearchParams hook
* Query string manipulation
* Syncing state dengan URL

**Project terkait**: Product Filter dengan URL State
- Products list
- Filter by category (query param)
- Filter by price range
- Sort options
- Search query
- Pagination
- State synced dengan URL
- Shareable URLs
- Browser back/forward tetap works

### Hari 154: Lazy Loading & Code Splitting
* React.lazy()
* Suspense component
* Route-based code splitting
* Component-based code splitting
* Loading fallbacks

**Project terkait**: Optimized Multi-page App
- Lazy load routes
- Suspense boundaries dengan loading states
- Error boundaries untuk lazy components
- Code splitting demonstration
- Bundle size comparison
- Network tab analysis
- Progressive loading

### Hari 155: Nested Layouts
* Layout components
* Outlet component
* Nested routes dengan layouts
* Persistent layouts

**Project terkait**: Admin Dashboard dengan Layouts
- Main layout (navbar, sidebar, footer)
- Dashboard layout (nested)
- Settings layout (nested)
- Outlet untuk nested content
- Breadcrumbs otomatis
- Sidebar navigation
- Active route highlighting

### Hari 156: Review Week 22 & Project
* Review React Router

**Project terkait**: Complete Blog Platform
- Home page dengan featured posts
- Blog listing dengan pagination
- Individual post page (dynamic)
- Author profile pages
- Category pages
- Search functionality
- Protected admin routes
- Create/edit post pages (protected)
- 404 page
- Lazy loaded routes
- URL state untuk filters
- Breadcrumb navigation
- Responsive layouts

---

## Minggu 23: State Management dengan React

### Hari 157: State Management Patterns
* Local vs global state
* Lifting state up
* Prop drilling problem
* State management strategies

**Project terkait**: State Management Demo
- Demonstrate prop drilling issue
- Lift state up example
- When to use local vs global
- Context as solution
- Multiple approaches comparison
- Best practices

### Hari 158: Context + useReducer Pattern
* Combining Context dan useReducer
* Global state management
* Actions dan dispatch pattern
* Organizing large reducers

**Project terkait**: Shopping Cart Management
- CartContext dengan useReducer
- Actions: ADD_ITEM, REMOVE_ITEM, UPDATE_QUANTITY, CLEAR_CART
- CartProvider component
- useCart custom hook
- Multiple components consuming cart
- Persist cart di localStorage
- Cart summary calculations

### Hari 159-160: Redux Toolkit - Setup & Basics
* Redux concepts (store, actions, reducers)
* Redux Toolkit installation
* configureStore
* createSlice
* useSelector dan useDispatch hooks

**Project terkait**: Counter dengan Redux Toolkit
- Setup Redux Toolkit
- Create counter slice
- Actions dan reducers
- Connect component dengan Redux
- Multiple counters sharing state
- DevTools integration
- Time travel debugging

### Hari 161-162: Redux Toolkit - Advanced
* Async thunks
* createAsyncThunk
* RTK Query basics
* Middleware
* Redux persist

**Project terkait**: User Management dengan Redux
- Users slice dengan async operations
- Fetch users (createAsyncThunk)
- Add, update, delete user
- Loading dan error states
- RTK Query untuk API calls
- Caching demonstration
- Redux DevTools usage
- Persist state dengan redux-persist

### Hari 163: Zustand (Alternative State Manager)
* Zustand introduction
* Create store
* Using store di components
* Immer integration
* Persist middleware

**Project terkait**: Todo App dengan Zustand
- Setup Zustand store
- Todos state dan actions
- Subscribe to store
- Multiple components using store
- Devtools integration
- Persist dengan localStorage
- Compare dengan Redux approach

### Hari 164: Review Week 23 & Project
* Review state management solutions

**Project terkait**: E-commerce Store dengan Redux Toolkit
- Products slice (fetch products)
- Cart slice (add, remove, update items)
- User/Auth slice (login, logout)
- Orders slice
- RTK Query untuk all API calls
- Complex state interactions
- Optimistic updates
- Error handling
- Loading states
- Redux DevTools
- Persist cart dan user state

---

## Minggu 24: TypeScript + React

### Hari 165: React dengan TypeScript - Setup
* Create React App dengan TypeScript
* tsconfig.json untuk React
* Type checking di JSX
* PropTypes vs TypeScript

**Project terkait**: TypeScript React Setup
- Create React App --template typescript
- Configure tsconfig.json
- Convert JavaScript components ke TypeScript
- Type errors demonstration
- ESLint configuration
- VS Code setup untuk best experience

### Hari 166: Component Props Typing
* Typing props
* Interface vs Type untuk props
* Optional props
* Children prop typing
* Default props dengan TypeScript

**Project terkait**: Typed Component Library
- Button component dengan typed props
- Input component
- Card component
- Props interface untuk each component
- Optional dan required props
- Default values
- Children typing
- Event handler types

### Hari 167: Hooks dengan TypeScript
* useState dengan types
* useEffect typing
* useRef typing
* useReducer dengan typed actions
* useContext dengan typed value

**Project terkait**: Typed Todo App
- Todo interface
- useState<Todo[]>
- useReducer dengan typed actions dan state
- Custom hooks dengan proper types
- Event handlers dengan types
- Form inputs dengan types
- Type-safe context

### Hari 168: Event Handlers & Forms
* Event types (MouseEvent, ChangeEvent, FormEvent)
* Form submission types
* Input element types
* Generic event handlers

**Project terkait**: Typed Form Component
- FormEvent untuk submission
- ChangeEvent untuk inputs
- Input component dengan generic type
- Controlled inputs dengan types
- Validation functions dengan types
- Error state typing
- Submit handler dengan proper types

### Hari 169: Generic Components
* Generic props
* Type constraints
* Generic hooks
* Reusable typed components

**Project terkait**: Generic Data Table
- Table<T> component
- Column definition dengan generics
- Row rendering dengan type safety
- Sort functions dengan generic types
- Filter dengan typed predicates
- Pagination dengan generics
- Usage examples dengan different data types

### Hari 170: Advanced Types di React
* Discriminated unions untuk props
* Conditional types
* Utility types (Partial, Pick, Omit) untuk props
* Type guards di components

**Project terkait**: Polymorphic Component
- Button yang bisa jadi 'button' atau 'a' tag
- Props berubah based on component type
- Discriminated unions untuk variants
- Type-safe polymorphism
- Complex prop types
- Utility types untuk prop manipulation

### Hari 171: Review Week 24 & Project
* Review TypeScript + React

**Project terkait**: Typed Task Management Dashboard
- Complete TypeScript React app
- Type-safe Redux Toolkit store
- Typed API calls dengan proper interfaces
- Generic components (Table, Form, Modal)
- Custom hooks dengan proper types
- Event handlers fully typed
- Type-safe routing
- No 'any' types allowed
- Complex state typing
- Utility types usage
- Discriminated unions untuk actions

---

## Minggu 25: Testing React Applications

### Hari 172: Testing Introduction
* Testing importance
* Types of tests (unit, integration, e2e)
* Jest basics
* React Testing Library introduction

**Project terkait**: First React Tests
- Setup testing environment
- Write simple component test
- Test rendering
- Test text content
- Run tests
- Watch mode
- Coverage report

### Hari 173: Testing Components
* Render methods
* Queries (getBy, findBy, queryBy)
* Screen object
* Testing Library best practices

**Project terkait**: Component Testing Suite
- Test Button component (rendering, props)
- Test Input component (user interaction)
- Test Card component (composition)
- Multiple test cases per component
- Arrange-Act-Assert pattern
- Descriptive test names

### Hari 174: Testing User Interactions
* fireEvent vs userEvent
* Testing clicks, typing, form submission
* Async interactions
* waitFor utility

**Project terkait**: Form Testing
- Test form rendering
- Test input changes
- Test form validation
- Test submission
- Test error messages
- Async validation testing
- User event library usage

### Hari 175: Testing Hooks
* @testing-library/react-hooks
* Testing custom hooks
* Act warnings
* Async hook testing

**Project terkait**: Custom Hooks Testing
- Test useLocalStorage hook
- Test useFetch hook
- Test useToggle hook
- Test with different initial values
- Test side effects
- Test cleanup
- Mock dependencies

### Hari 176: Mocking & Spying
* Jest mocks
* Mock functions
* Mock modules
* Spying on functions
* Mock API calls

**Project terkait**: API Testing
- Mock fetch/axios
- Test loading states
- Test success responses
- Test error handling
- Mock timers
- Mock localStorage
- Spy on callbacks

### Hari 177: Testing Context & Redux
* Testing Context providers
* Testing components that use Context
* Testing Redux connected components
* Testing Redux slices

**Project terkait**: State Management Testing
- Test AuthContext provider
- Test components consuming context
- Test Redux store
- Test async thunks
- Test reducers
- Test selectors
- Integration tests untuk state flow

### Hari 178: Review Week 25 & Project
* Review testing strategies

**Project terkait**: Fully Tested Todo App
- Unit tests untuk all components
- Integration tests untuk features
- Test custom hooks
- Test Redux store
- Mock API calls
- Test routing
- Test forms dan validation
- Test error boundaries
- 80%+ code coverage
- CI/CD ready tests

---

## Minggu 26: Advanced React Patterns

### Hari 179: Error Boundaries
* Error boundary concept
* componentDidCatch
* Fallback UI
* Error boundary best practices
* Logging errors

**Project terkait**: Error Boundary Implementation
- Create ErrorBoundary component
- Wrap components dengan boundary
- Custom error UI
- Reset error boundary
- Different boundaries untuk different sections
- Error logging service integration
- Production error handling

### Hari 180: Portals
* ReactDOM.createPortal
* Use cases (modals, tooltips)
* Event bubbling dengan portals
* Styling portal content

**Project terkait**: Modal & Tooltip Library
- Modal component dengan portal
- Tooltip component
- Close on backdrop click
- Close on ESC key
- Focus management
- Accessibility considerations
- Z-index management
- Multiple modals support

### Hari 181: Refs & Imperative Handle
* useRef advanced usage
* forwardRef
* useImperativeHandle
* Ref callback pattern

**Project terkait**: Custom Input Library
- Input component dengan forwardRef
- Expose focus method
- Expose clear method
- Parent component controlling child
- useImperativeHandle untuk custom API
- Video player dengan imperative controls

### Hari 182: Performance Optimization
* React.memo
* useMemo & useCallback review
* React DevTools Profiler
* Virtualization introduction
* Code splitting best practices

**Project terkait**: Optimized Large List
- Large list rendering (1000+ items)
- React.memo untuk list items
- useMemo untuk expensive calculations
- useCallback untuk callbacks
- React Window untuk virtualization
- Performance measurements
- Before/after comparison
- Profiler analysis

### Hari 183: React Concurrent Features
* Concurrent rendering intro
* useTransition
* useDeferredValue
* Suspense untuk data fetching

**Project terkait**: Concurrent Features Demo
- Heavy computation component
- useTransition untuk non-urgent updates
- useDeferredValue untuk derived state
- Suspense boundaries
- Compare concurrent vs non-concurrent
- User experience improvements
- Loading states optimization

### Hari 184-185: Server Components & RSC (Theory)
* Server Components concept
* Client vs Server components
* Data fetching strategies
* Streaming
* Next.js preview (will be detailed in Phase 4)

**Project terkait**: Server vs Client Components Comparison
- Compare rendering approaches
- Understand benefits of each
- When to use server components
- When to use client components
- Prepare for Next.js transition
- Theoretical examples
- Bundle size comparison

### Hari 186: Accessibility (a11y)
* ARIA attributes
* Keyboard navigation
* Screen reader support
* Focus management
* Semantic HTML

**Project terkait**: Accessible Form & Navigation
- Form dengan proper labels
- ARIA attributes
- Keyboard navigation support
- Focus visible states
- Screen reader tested
- Color contrast
- Error announcements
- Skip links

### Hari 187: Internationalization (i18n)
* react-i18next setup
* Translation files
* Language switching
* Pluralization
* Date/number formatting

**Project terkait**: Multi-language App
- Setup i18next
- Translation files (EN, ID)
- Language switcher
- Translate all text
- Pluralization examples
- Date formatting per locale
- RTL support demo
- Missing translation handling

### Hari 188-189: Design Systems & Storybook
* Storybook installation
* Writing stories
* Component documentation
* Interactive props
* Addons

**Project terkait**: Component Library Documentation
- Install Storybook
- Stories untuk each component
- Controls untuk props
- Docs addon
- Different variants showcase
- Actions addon untuk events
- Accessibility addon
- Visual regression testing setup

### Hari 190: Review Week 26
* Review advanced patterns

**Project terkait**: Pattern Showcase App
- Error boundaries implementation
- Portal usage (modals, tooltips)
- Performance optimizations
- Concurrent features
- Accessibility features
- i18n support
- Documented di Storybook
- Production-ready patterns

---

## Minggu 27-28: Final Projects Fase 2

### Hari 191-195: Project 1 - Social Media Dashboard
**Project**: Instagram-like Dashboard

**Features to implement**:
- User authentication flow (login/register)
- Feed dengan posts (infinite scroll)
- Like, comment, share functionality
- User profile pages
- Follow/unfollow users
- Create post dengan image upload
- Stories feature
- Real-time notifications (simulated)
- Dark mode
- Responsive design
- TypeScript throughout
- State management dengan Redux Toolkit
- React Router untuk navigation
- Framer Motion animations
- Testing dengan React Testing Library
- Error boundaries
- Performance optimized
- Accessibility compliant

### Hari 196-200: Project 2 - E-Learning Platform
**Project**: Online Course Platform

**Features to implement**:
- Course catalog
- Course details page
- Video player untuk lessons
- Progress tracking
- Quiz system dengan scoring
- Certificate generation
- User dashboard
- Instructor dashboard
- Course search & filter
- Reviews & ratings
- Shopping cart & checkout
- User authentication
- Role-based access (student, instructor, admin)
- TypeScript + React
- Redux Toolkit untuk global state
- React Hook Form untuk forms
- React Router
- Chart.js untuk analytics
- Responsive design
- Dark mode
- i18n support
- Fully tested
- Storybook documentation
- Production-ready code

---

## 🎉 Selamat! Fase 2 Selesai!

Anda telah menguasai:
- ✅ TypeScript fundamentals & advanced features
- ✅ React fundamentals (components, hooks, JSX)
- ✅ Advanced React patterns & optimization
- ✅ State management (Context, Redux Toolkit, Zustand)
- ✅ React Router & navigation
- ✅ Styling solutions (CSS Modules, Styled Components, Tailwind)
- ✅ Forms & validation
- ✅ Testing React applications
- ✅ TypeScript + React integration
- ✅ Accessibility & internationalization
- ✅ Performance optimization
- ✅ Design systems & documentation

**Skill Level**: Anda sekarang bisa build complex frontend applications dengan React dan TypeScript secara profesional!

**Next Step**: Fase 3 akan fokus pada backend development dengan Node.js dan Express untuk melengkapi skill full-stack Anda!

**Portfolio Pieces dari Fase 2**:
1. Social Media Dashboard (Complex React app)
2. E-Learning Platform (Full-featured educational platform)
3. Component Library dengan Storybook (Reusable & documented)
