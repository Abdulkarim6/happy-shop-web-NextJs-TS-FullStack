# Happy Shop Web 🛍️

A modern, full-stack e-commerce application built with the latest web technologies including Next.js 15, React 19, and Tailwind CSS v4.

# Admin
Email: karim@m.com
Pass: 121212

🔗 **Live Demo:** [https://happy-shop-web.vercel.app/](https://happy-shop-web.vercel.app/)

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/)
- **Animations:** [GSAP](https://gsap.com/), [Embla Carousel](https://www.embla-carousel.com/)
- **Database:** [MongoDB](https://www.mongodb.com/)
- **Authentication:** [NextAuth.js v5](https://authjs.dev/)
- **Image Hosting:** [Cloudinary](https://cloudinary.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## ✨ Comprehensive Features

### 🛍️ User & Shopping Experience
- **Advanced Product Browsing:** Real-time search, dynamic filtering, and server-side pagination.
- **Quick View Modals:** Interactive modals to view product details instantly without leaving the page.
- **Cart & Checkout:** Seamless "add to cart" functionality, cart management, and a complete checkout page.
- **Review & Ratings:** Logged-in users can leave reviews and star ratings on purchased products.
- **Modern UI/UX:** Responsive design with smooth animations using GSAP and Tailwind v4.
- **Secure Auth:** User authentication powered by NextAuth v5 (Credentials/Social Login).
- **Image Optimization:** High-performance image delivery via Cloudinary.

### 🔐 Admin & Security
- **Secure Admin Panel:** Protected routes accessible only to users with Admin roles.
- **User Management:** Dashboard functionality to view, delete, or upgrade users to Admin.
- **Product & Order Management:** Complete CRUD (Create, Read, Update, Delete) operations for adding new products and updating order statuses directly to the database.

## 🚀 Upcoming Features (In Progress)
- **Payment Gateway Integration:** Planning to integrate a secure payment gateway (Stripe) for real-time transactions.

### ⚙️ Technical Highlights
- **Performance Optimization:** Leveraging Next.js SSR (Server-Side Rendering) and SSG (Static Site Generation) for blazing-fast loading and SEO.
- **Database Integration:** Seamless fetching and mutation of data using MongoDB.
- **Highly Reusable Components:** Clean code architecture using reusable React components for scalability.

## 📂 Project Structure

```bash
happy-shop-web/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
├── lib/              # Utility functions and DB connection
└── types/            # TypeScript type definitions
└── auth.ts/          # auth functions
└── middleware.ts/    # Protect routes
