# AZRON Cheats Gaming Store

## Overview

AZRON Cheats is a modern e-commerce platform specializing in premium gaming cheats and enhancements for mobile and PC platforms. The application provides a sleek, gaming-themed interface for browsing and purchasing various cheat products including aimbots, ESP features, and other game modifications. The platform features a complete order management system with Discord integration for real-time notifications and supports file upload functionality for payment screenshots.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom electric blue gaming theme and CSS variables for consistent theming
- **UI Components**: Radix UI primitives with shadcn/ui design system for accessible, customizable components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API with Express routes for order management
- **File Handling**: Multer middleware for payment screenshot uploads with size and type validation
- **External Integration**: Discord webhook integration for real-time order notifications

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with Neon serverless hosting
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Data Layer**: Drizzle ORM with type-safe queries and automatic TypeScript generation
- **Development Storage**: In-memory storage implementation for rapid development and testing

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: Built-in Express security middleware for request handling and validation

### External Dependencies

- **Database Hosting**: Neon Database for serverless PostgreSQL hosting
- **Discord Integration**: Discord webhooks for real-time order notifications to sales channels
- **Font Services**: Google Fonts for custom typography (Orbitron for gaming aesthetic, Inter for readability)
- **UI Framework**: Radix UI for accessible component primitives
- **Development Tools**: Replit-specific plugins for enhanced development experience in cloud environment
- **File Storage**: Local file system storage for payment screenshot uploads with organized directory structure

The application uses a monorepo structure with shared TypeScript schemas between client and server, ensuring type consistency across the full stack. The gaming-themed design features electric blue color schemes, custom animations, and responsive layout optimized for both desktop and mobile users.