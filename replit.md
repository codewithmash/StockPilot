# Overview

This is a student portal application for Sunrise University, Alwar. The application provides students with access to their academic information, examination results, admission details, and ID card services. It's built as a full-stack web application with a React frontend and Express.js backend, using PostgreSQL for data persistence and Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using modern React with TypeScript, featuring:

- **React with Vite**: Fast development and build tooling for optimal performance
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and React Context for authentication
- **UI Framework**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom color variables for university branding
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

The application follows a component-based architecture with clear separation between layout components, page components, and reusable UI components.

## Backend Architecture

The backend is implemented using:

- **Express.js**: RESTful API server with middleware for request logging and error handling
- **TypeScript**: Full type safety across the entire backend
- **Memory Storage**: In-memory data storage with hardcoded student data for demonstration
- **Session Management**: Basic authentication without sessions (stateless)
- **API Design**: REST endpoints following conventional patterns

## Database Design

The schema includes two main entities:

- **Students**: Core student information including credentials, enrollment details, and academic program
- **Exam Results**: Student examination records with marks, results, and dates
- **PostgreSQL**: Configured via Drizzle ORM with Neon Database integration
- **Type Safety**: Drizzle generates TypeScript types from schema definitions

## Authentication & Authorization

- **Simple Credential-Based Auth**: Username/password authentication without JWT or sessions
- **Frontend Auth Context**: React Context manages authentication state
- **Session Storage**: Browser session storage for persistence across page refreshes
- **Route Protection**: Client-side route guards redirect unauthenticated users

## Development & Build Setup

- **Development**: Vite dev server with HMR and Express API server running concurrently
- **Production Build**: Vite builds frontend assets, esbuild bundles backend for deployment
- **TypeScript Configuration**: Shared types between frontend and backend via shared directory
- **Path Aliases**: Configured for clean imports across the application

The architecture prioritizes simplicity and developer experience while maintaining clear separation of concerns and type safety throughout the stack.

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database operations and schema management
- **Drizzle Kit**: Database migration and schema management tools

## UI & Component Libraries
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Radix UI**: Unstyled, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

## State Management & Data Fetching
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition

## Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript/TypeScript bundler for production builds

## Runtime & Server
- **Express.js**: Web application framework for the API server
- **Node.js**: JavaScript runtime environment

## Additional Utilities
- **date-fns**: Date manipulation and formatting utilities
- **clsx & class-variance-authority**: Conditional CSS class management
- **wouter**: Lightweight client-side routing library