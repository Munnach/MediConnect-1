# MediCare Hub

## Overview

MediCare Hub is a full-stack healthcare platform that connects users to manage medications, track food intake, set reminders, and participate in a medicine marketplace. The application enables users to buy/sell unused medications, donate medicines, track medication schedules, and monitor food-medicine interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & UI Library**
- React 18+ with TypeScript for type safety
- Vite as the build tool for fast development and optimized production builds
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**Design System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming support (light/dark modes)
- Responsive design with mobile-first approach

**State Management**
- React Query handles all server state (medicines, listings, donations, reminders, food logs)
- Local component state with React hooks for UI interactions
- Form state managed via react-hook-form with Zod validation

### Backend Architecture

**Server Framework**
- Express.js running on Node.js
- ESM module system throughout
- Custom middleware for request logging and JSON parsing with raw body access
- Vite middleware integration for HMR during development

**API Design**
- RESTful API structure with `/api` prefix
- Route handlers organized in `server/routes.ts`
- Storage abstraction layer via `IStorage` interface in `server/storage.ts`
- File upload support via Multer (10MB limit, image/PDF only)

**Development vs Production**
- Development: Vite dev server with HMR and custom error overlays
- Production: Static asset serving from `dist/public`
- Separate build processes for client (Vite) and server (esbuild)

### Data Layer

**Database**
- PostgreSQL as the primary database
- Drizzle ORM for type-safe database queries and migrations
- Schema defined in `shared/schema.ts` with Zod validation schemas

**Core Data Models**
1. **Users**: Authentication, profiles, addresses (JSONB array)
2. **Medicines**: Drug information, generic names, categories, food compatibility (JSONB), side effects
3. **Marketplace Listings**: Prices, quantities, expiry dates, active status
4. **Donations**: Medicine donations with donor tracking
5. **Reminders**: Medication schedules with times and frequencies
6. **Food Logs**: Meal tracking with calorie information
7. **Orders**: Purchase tracking
8. **Cart Items**: Shopping cart management

**Data Patterns**
- UUID primary keys via `gen_random_uuid()`
- Timestamps for audit trails (`created_at`)
- JSONB fields for flexible data (addresses, food compatibility)
- Foreign key relationships between entities

### Authentication & Authorization

Currently implements basic user management structure. Authentication mechanism appears to be in progress with user creation endpoints but no visible session management in the provided code.

### File Structure

**Monorepo Organization**
- `/client`: Frontend React application
- `/server`: Backend Express application  
- `/shared`: Shared types and schemas used by both client and server
- `/migrations`: Database migration files

**Path Aliases**
- `@/*`: Client source files (`client/src/*`)
- `@shared/*`: Shared schemas and types
- `@assets/*`: Static assets

## External Dependencies

### Database & ORM
- **Neon Database** (@neondatabase/serverless): Serverless PostgreSQL connection
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect
- **connect-pg-simple**: PostgreSQL session store for Express

### Frontend Libraries
- **React & React DOM**: UI framework
- **Wouter**: Lightweight routing
- **TanStack Query**: Data fetching and caching
- **react-hook-form**: Form management
- **Zod**: Runtime validation
- **date-fns**: Date manipulation

### UI Component Libraries
- **Radix UI**: Headless UI primitives (20+ components)
- **shadcn/ui**: Pre-built accessible components
- **cmdk**: Command menu component
- **class-variance-authority**: CSS variant management
- **tailwind-merge & clsx**: CSS class utilities

### Development Tools
- **Vite**: Build tool and dev server
- **TypeScript**: Type checking
- **ESBuild**: Server bundling for production
- **Replit Plugins**: Development banners, cartographer, runtime error overlays

### Backend Utilities
- **Multer**: File upload handling
- **Express**: Web framework
- **nanoid**: ID generation

### Testing & Development
- Build process uses `tsx` for TypeScript execution in development
- Separate production build combines Vite (client) and esbuild (server) outputs