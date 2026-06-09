# 🚚 Shuttle TMS - Transportation Management System

A modern, responsive Transportation Management System (TMS) built with React 19.2.0, Vite, and Tailwind CSS 4.1.18.

## 🎯 Project Overview

Shuttle TMS is a comprehensive transportation management system designed for Tbilisi shuttle dispatch operations. It provides:

- **Real-time Operations**: Live trip monitoring and GPS tracking
- **Driver Management**: Personalized portals and mobile access
- **Customer Experience**: Automated booking and multi-language support
- **Financial Management**: Automated pricing and margin calculation
- **Performance Analytics**: On-time delivery and fleet utilization tracking

## 🔧 Tech Stack

- **Framework**: React 19.2.0
- **Build Tool**: Vite + Rolldown
- **Styling**: Tailwind CSS 4.1.18
- **Icons**: Lucide React
- **Forms**: React Hook Form + Yup validation
- **State Management**: Context API (Dark Mode, Routing)
- **Animation**: Framer Motion
- **Testing**: Vitest + React Testing Library

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build (http://localhost:4173)
npm run preview

# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Auto-fix linting issues
npm run lint -- --fix
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── architect/        # System management components
│   ├── booking/          # Booking and calendar components
│   └── shared/           # Shared components
├── context/              # State management (DarkMode, Router)
├── hooks/                # Custom hooks
├── pages/                # Page components
├── data/                 # Mock data
├── lib/                  # API and utilities
├── utils/                # Helper functions
├── App.jsx               # Main app with routing
├── main.jsx              # Entry point
└── assets/               # Static assets
```

## 🎨 Features

### 🏠 Landing Page
- Company information and services
- Pricing plans
- Features showcase
- Timeline
- ROI Calculator
- Contact form

### 📊 Project Architect
- Real-time TMS monitoring
- System management interface
- Dashboard with metrics
- Database integration

### 📅 Booking System
- Step-by-step booking process
- Availability calendar
- Form validation
- Responsive design

## 🔒 Security

- **No hardcoded secrets** - all credentials in .env files
- **XSS prevention** - proper JSX escaping
- **API security** - environment variable configuration
- **Build-time checks** - security audit in CI

## 🚀 Performance

- **Code splitting** - React.lazy() for route-based splitting
- **Tree shaking** - unused imports removal
- **Gzip compression** - 70%+ reduction in bundle size
- **Performance monitoring** - Lighthouse reports

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-optimized interface
- Dark mode support

## 🔄 CI/CD

- **Build checks**: Linting, testing, type checking
- **Deployment**: Production-ready builds
- **Monitoring**: Performance and error tracking

## 📚 Documentation

- `PROJECT-ARCHITECT-README.md` - System architecture
- `MCP-README.md` - MCP server configuration
- `.mcpconfig.json` - Intelligent tool selection rules
- `AUDIT-REPORT.md` - Project health and security audit

## 🎯 Goals

- **Production-ready**: 99.9% uptime with real-time monitoring
- **User Experience**: Fast loading and intuitive interface
- **Developer Experience**: Intelligent assistance and automated workflows
- **Business Impact**: Improved operations and customer satisfaction

## 📞 Contact

**Project Owner**: Travelinker99@gmail.com  
**Location**: Tbilisi, Georgia  
**Phone**: +995597775309

## 📄 License

MIT License - see LICENSE file for details