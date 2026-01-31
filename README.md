# 🌐 English Hive

A comprehensive English learning and practice platform with interactive lessons, quizzes, and a robust admin dashboard.

**Live Site:** [https://english-hive-green.vercel.app/](https://english-hive-green.vercel.app/)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [Key Features Breakdown](#key-features-breakdown)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### For Learners
- **Interactive Learning Modules** - Structured lessons organized by difficulty levels
- **Practice Exercises** - Reinforce learning with interactive practice problems
- **Quiz System** - Comprehensive quizzes with instant feedback
- **Progress Tracking** - Monitor your learning progress with detailed statistics
- **Leaderboard** - Compete with other learners and track rankings
- **Certificate Generation** - Earn and download certificates upon completion
- **Book Library** - Access to curated English learning resources

### For Administrators
- **Dashboard** - Comprehensive admin control panel
- **Content Management** - Add and manage lessons, topics, and units
- **Quiz Management** - Create and manage quiz questions and categories
- **User Management** - Monitor and manage user accounts
- **Payment Tracking** - Track all user payments and purchases
- **Statistics** - View detailed analytics and learning statistics

### General Features
- **Authentication** - Secure Firebase authentication system
- **Responsive Design** - Mobile-friendly interface with Tailwind CSS
- **Payment Integration** - Stripe payment processing
- **Rich Content** - Support for markdown, animations, and multimedia
- **Real-time Updates** - React Query for efficient data fetching

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing

### State Management & Data Fetching
- **TanStack React Query** - Data synchronization and caching
- **React Hook Form** - Efficient form handling

### UI Components & Animations
- **Material-UI (MUI)** - Component library with data grid
- **Lottie React** - JSON-based animations
- **Lucide React** - Modern icon library
- **React Icons** - Comprehensive icon set
- **Keen Slider** - Lightweight carousel
- **AOS (Animate On Scroll)** - Scroll animation library

### Backend & Services
- **Firebase** - Authentication and real-time database
- **Axios** - HTTP client
- **Stripe** - Payment processing
- **EmailJS** - Email notifications

### Content & Export
- **React Markdown** - Markdown rendering
- **html2canvas** - Screenshot capability
- **jsPDF** - PDF generation
- **Chart.js** - Data visualization

### Development Tools
- **ESLint** - Code quality
- **TypeScript Compiler** - Type checking

---

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd english-hive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file with the following variables:
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_STRIPE_PUBLIC_KEY=your_stripe_key
   VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Vite) |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint to check code quality |
| `npm run preview` | Preview production build locally |

---

## 🔑 Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Stripe Configuration
VITE_STRIPE_PUBLIC_KEY=

# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

---

## 🎯 Key Features Breakdown

### Learning System
- Structured lessons from beginner to advanced levels
- Interactive exercises with instant feedback
- Progress tracking across all modules

### Quiz Platform
- Multiple quiz categories
- Question bank management
- Instant result evaluation
- Performance analytics

### Payment Integration
- Secure Stripe integration
- Multiple payment options
- Purchase tracking and history
- Invoice generation

### User Management
- Secure Firebase authentication
- User profile management
- Role-based access control (Admin/User)
- Activity tracking

### Admin Dashboard
- Comprehensive analytics dashboard
- Content management tools
- User activity monitoring
- Financial reporting

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is private and proprietary. All rights reserved.

---

## 📧 Contact & Support

For support or inquiries, please contact the development team through the official channels.

---

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Firebase](https://firebase.google.com/) - Backend services
- [Stripe](https://stripe.com/) - Payment processing

---

**Last Updated:** January 2026
