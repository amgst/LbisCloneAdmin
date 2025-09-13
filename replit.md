# Overview

This is a full-stack web application for an online learning platform called "LBIS Tech" that offers technology certification courses. The platform allows users to browse courses, view testimonials, contact the organization, and includes an admin panel for managing content. It's built as a modern React application with an Express.js backend and uses PostgreSQL for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Hybrid approach using both shadcn/ui (Radix UI primitives with Tailwind) and Ant Design components
- **State Management**: TanStack Query for server state management and data fetching
- **Styling**: Tailwind CSS with CSS custom properties for theming and dark mode support
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Request Handling**: Standard Express middleware for JSON parsing and URL encoding
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reloading with Vite middleware integration

## Data Storage
- **Database**: PostgreSQL with connection pooling via Neon Database serverless driver
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Strongly typed database schema with Zod validation for runtime type checking
- **Fallback**: In-memory storage implementation for development/testing purposes

## Key Data Models
- **Courses**: Course information with pricing, curriculum, enrollment counts
- **Testimonials**: Student reviews with ratings and company information
- **Site Stats**: Platform metrics like total students, success rates, revenue
- **Enrollments**: Student course registrations
- **Contact Messages**: User inquiries and contact form submissions

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: Basic session-based authentication (no complex auth provider integration)

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Environment Configuration**: DATABASE_URL environment variable for database connection

## Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment including error overlay, cartographer, and dev banner
- **Build Tools**: esbuild for server bundling, Vite for client bundling

## UI Libraries
- **Radix UI**: Headless component primitives for accessibility and functionality
- **Ant Design**: Complete component library for admin interface and complex forms
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing

## Utility Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition
- **date-fns**: Date manipulation and formatting
- **clsx/class-variance-authority**: Conditional CSS class utilities

The application follows a clean separation between client and server code, with shared TypeScript types and validation schemas. The architecture supports both development and production environments with appropriate tooling and optimizations for each.