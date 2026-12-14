# Happy Shop Web 🛍️

A modern, full-stack e-commerce application built with the latest web technologies including Next.js 15, React 19, and Tailwind CSS v4.

### Admin Demo (Read-Only)
Explore all admin dashboard routes and features without modifying database records:
- **Email:** `demoAdmin@happyshop.test`
- **Password:** `demoAdmin`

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

## 📂 Build logs
```bash
Route (app)                                    Size  First Load JS  Revalidate  Expire
┌ ○ /                                         16 kB         134 kB          1h      1y
├ ○ /_not-found                               164 B         102 kB          1h      1y
├ ƒ /account/auth                           5.21 kB         140 kB
├ ƒ /api/auth/[...nextauth]                   164 B         102 kB
├ ƒ /api/getQuantityOfItemsForEachSizes       164 B         102 kB
├ ƒ /api/loadMyOrders                         164 B         102 kB
├ ƒ /api/searchingProducts                    164 B         102 kB
├ ○ /bag                                    6.46 kB         158 kB          1h      1y
├ ● /blog/[slug]                              178 B         111 kB          1h      1y
├   ├ /blog/White-Shirt-for-Every-Occasion                                  1h      1y
├   ├ /blog/Modern-panjabi-styles                                           1h      1y
├   ├ /blog/cotton-saree-careee                                             1h      1y
├   └ /blog/change-Looks                                                    1h      1y
├ ƒ /categories/[...category]               42.1 kB         202 kB
├ ƒ /checkout                               5.18 kB         166 kB
├ ƒ /dashboard                              1.48 kB         124 kB
├ ○ /dashboard/addProduct                     196 B         226 kB          1h      1y
├ ƒ /dashboard/allOrders                    2.05 kB         120 kB
├ ƒ /dashboard/manageProducts               4.68 kB         172 kB
├ ƒ /dashboard/updateProduct/[productid]      744 B         232 kB
├ ○ /deleveryPolicy                           164 B         102 kB          1h      1y
├ ○ /exchange_Complain                        164 B         102 kB          1h      1y
├ ƒ /productDetail/[productId]              4.71 kB         148 kB
├ ○ /return_RefundPolicy                      164 B         102 kB          1h      1y
└ ○ /testimonials                           6.18 kB         136 kB          1h      1y
+ First Load JS shared by all                102 kB
  ├ chunks/05906d03-f32210fc84f82348.js     54.2 kB
  ├ chunks/1867-3b9aa2b6c2bd7841.js         45.8 kB
  └ other shared chunks (total)             2.02 kB


○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
