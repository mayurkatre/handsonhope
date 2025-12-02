# Hands on Hope - Orphanage Support Platform

A modern web application built with React and Vite for managing orphanage support operations including child profiles, needs tracking, donations, volunteering, and administration.

## Technical Stack

### Frontend Framework
- **React** - JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **React Router** - Declarative routing for React applications
- **Tailwind CSS** - Utility-first CSS framework

### UI Components
- **Lucide React** - Beautiful & consistent icons
- **Recharts** - Charting library built on D3
- **Styled JSX** - CSS-in-JS library

### State Management & Utilities
- **localStorage** - Client-side data persistence
- **React Hooks** - State and lifecycle management

### Development Tools
- **TypeScript** - Typed superset of JavaScript
- **ESLint** - Code quality enforcement
- **Prettier** - Code formatting

## Project Structure

```
/apps/web/
├── src/
│   ├── app/                 # Page components following file-based routing
│   │   ├── about/           # About page
│   │   ├── admin/           # Admin dashboard
│   │   ├── contact/         # Contact page
│   │   ├── donate/          # Donation system
│   │   ├── events/          # Events calendar
│   │   ├── needs/           # Needs board
│   │   ├── profiles/        # Orphan profiles
│   │   ├── volunteer/       # Volunteer system
│   │   └── ...              # Additional pages
│   ├── components/          # Reusable UI components
│   ├── utils/               # Utility functions
│   └── ...                  # Other source files
├── public/                  # Static assets
│   └── data/                # Sample data files
├── plugins/                 # Vite plugins
└── ...                      # Configuration files
```

## Key Features

### 1. Orphan Profiles Management
- Grid layout displaying all children in care
- Detailed profile modals with stories and needs
- Filtering by age, gender, and support category

### 2. Needs Board System
- Intelligent recommendation engine
- Progress tracking for funding goals
- Filtering and sorting capabilities
- Urgency indicators and deadlines

### 3. Donation Processing
- Secure donation forms with validation
- Quick amount selection
- Need designation options
- Recurring donation support

### 4. Volunteer Coordination
- Volunteer signup forms
- Event RSVP system
- Skills and availability tracking

### 5. Events Calendar
- Categorized event listings
- Registration tracking
- Social sharing capabilities

### 6. Administration Dashboard
- Real-time statistics overview
- Donation history management
- Needs and events administration
- Data visualization charts

## Data Management

### localStorage Implementation
The application uses browser localStorage for data persistence:
- **ORPHANS** - Child profile information
- **NEEDS** - Current funding needs
- **EVENTS** - Organizational events
- **DONATIONS** - Donation records
- **VOLUNTEERS** - Volunteer registrations
- **STATS** - Aggregate statistics
- **TESTIMONIALS** - User testimonials
- **DONOR_PREFERENCES** - Donor category preferences

### Recommendation Engine
Intelligent need recommendations based on:
- Donor preference history
- Need urgency levels
- Funding progress percentages
- Deadline proximity

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot reloading.

### Type Checking
```bash
npm run typecheck
```
Runs TypeScript type checking.

## Environment Requirements

- **Node.js** - Version 16 or higher
- **npm** - Package manager
- Modern web browser for optimal experience

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Considerations

- Optimized bundle sizes with Vite
- Lazy loading for non-critical components
- Efficient re-rendering with React.memo
- localStorage caching for offline capability

## Security Notes

- Client-side only storage (localStorage)
- Form validation and sanitization
- No server-side data processing
- Secure routing with React Router

## Customization

### Color Scheme
- Primary: `#0E6BA8` (Blue)
- Accent: `#FFB74D` (Orange)
- Secondary UI elements use Tailwind's default palette

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Adaptive component sizing

## Development Guidelines

### Component Structure
1. Use functional components with hooks
2. Implement TypeScript interfaces for props
3. Follow accessibility best practices
4. Maintain consistent styling with Tailwind

### Data Handling
1. Use provided localStorage utilities
2. Implement proper error handling
3. Validate user inputs
4. Update stats in real-time

### Routing
1. File-based routing in `/src/app/`
2. Page components named `page.jsx`
3. Automatic route generation via `routes.ts`

## Deployment

The application is a static site that can be deployed to any hosting provider that supports static file serving:
- Vercel
- Netlify
- GitHub Pages
- Traditional web servers

Build command:
```bash
npm run build
```

Output directory: `dist/`