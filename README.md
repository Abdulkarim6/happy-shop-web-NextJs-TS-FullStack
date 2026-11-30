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
Directory structure:
└── abdulkarim6-happy-shop-web-nextjs-ts-fullstack/
    ├── README.md
    ├── components.json
    ├── eslint.config.mjs
    ├── next.config.ts
    ├── package.json
    ├── pnpm-workspace.yaml
    ├── postcss.config.mjs
    ├── tsconfig.json
    ├── vercel.json
    ├── public/
    │   └── generated.json
    └── src/
        ├── auth.ts
        ├── middleware.ts
        ├── app/
        │   ├── globals.css
        │   ├── layout.tsx
        │   ├── not-found.tsx
        │   ├── page.tsx
        │   ├── (pages)/
        │   │   ├── (bag-checkout)/
        │   │   │   ├── bag/
        │   │   │   │   └── page.tsx
        │   │   │   └── checkout/
        │   │   │       └── page.tsx
        │   │   ├── (DeleveryPolicyTerms)/
        │   │   │   ├── deleveryPolicy/
        │   │   │   │   ├── loading.tsx
        │   │   │   │   └── page.tsx
        │   │   │   ├── exchange_Complain/
        │   │   │   │   ├── loading.tsx
        │   │   │   │   └── page.tsx
        │   │   │   └── return_RefundPolicy/
        │   │   │       ├── loading.tsx
        │   │   │       └── page.tsx
        │   │   ├── (products)/
        │   │   │   └── categories/
        │   │   │       └── [...category]/
        │   │   │           ├── error.tsx
        │   │   │           └── page.tsx
        │   │   ├── account/
        │   │   │   └── auth/
        │   │   │       └── page.tsx
        │   │   ├── blog/
        │   │   │   ├── blog.ts
        │   │   │   ├── loading.tsx
        │   │   │   └── [slug]/
        │   │   │       └── page.tsx
        │   │   ├── dashboard/
        │   │   │   ├── layout.tsx
        │   │   │   ├── page.tsx
        │   │   │   ├── addProduct/
        │   │   │   │   └── page.tsx
        │   │   │   ├── allOrders/
        │   │   │   │   └── page.tsx
        │   │   │   ├── manageProducts/
        │   │   │   │   └── page.tsx
        │   │   │   └── updateProduct/
        │   │   │       └── [productid]/
        │   │   │           └── page.tsx
        │   │   └── testimonials/
        │   │       ├── loading.tsx
        │   │       └── page.tsx
        │   ├── actions/
        │   │   ├── addProduct.ts
        │   │   ├── addProductToBag.ts
        │   │   ├── addReview.ts
        │   │   ├── authActions.ts
        │   │   ├── authFormSubmit.ts
        │   │   ├── checkoutActions.ts
        │   │   ├── deleteOrder.ts
        │   │   ├── deleteProduct.ts
        │   │   ├── deleteUser.ts
        │   │   ├── makeAdmin.ts
        │   │   ├── ordersManageActions.ts
        │   │   ├── postNewRegisterUser.ts
        │   │   ├── productSchema.ts
        │   │   └── updateProduct.ts
        │   ├── api/
        │   │   ├── auth/
        │   │   │   └── [...nextauth]/
        │   │   │       └── route.ts
        │   │   ├── getNewArrivals/
        │   │   │   └── route.ts
        │   │   ├── getQuantityOfItemsForEachSizes/
        │   │   │   └── route.ts
        │   │   ├── loadMyOrders/
        │   │   │   └── route.ts
        │   │   ├── searchingProducts/
        │   │   │   └── route.ts
        │   │   └── users/
        │   │       └── route.ts
        │   ├── authFormComponents/
        │   │   ├── AlertListener.tsx
        │   │   ├── FormSwitch.tsx
        │   │   ├── SocialLoginButtons.tsx
        │   │   └── SubmitButton.tsx
        │   ├── bag-checkoutComponents/
        │   │   ├── AddressFormDialog.tsx
        │   │   ├── BagClient.tsx
        │   │   └── CheckoutClient.tsx
        │   ├── components/
        │   │   ├── deleveryPolicy_TermsComponents/
        │   │   │   ├── DeleveryPolicy/
        │   │   │   │   └── DeleveryPolicy.tsx
        │   │   │   ├── DeleveryPolicy_TermsParent/
        │   │   │   │   └── DeleveryPolicy_TermsParent.tsx
        │   │   │   ├── Exchange_Complain/
        │   │   │   │   └── Exchange_Complain.tsx
        │   │   │   └── Return_RefundPolicy/
        │   │   │       └── Return_RefundPolicy.tsx
        │   │   ├── Form/
        │   │   │   └── Form.tsx
        │   │   ├── homeComponents/
        │   │   │   ├── Banner/
        │   │   │   │   └── Banner.tsx
        │   │   │   ├── Blog/
        │   │   │   │   └── Blog.tsx
        │   │   │   ├── Categories/
        │   │   │   │   └── Categories.tsx
        │   │   │   ├── CustomerBenefits/
        │   │   │   │   └── CustomerBenefits.tsx
        │   │   │   ├── NewArrivals/
        │   │   │   │   ├── NewArrivals.tsx
        │   │   │   │   └── NewArrivalsClient.tsx
        │   │   │   ├── StylishLooks/
        │   │   │   │   └── StylishLooks.tsx
        │   │   │   └── Testimonials/
        │   │   │       ├── AddReview.tsx
        │   │   │       ├── Rating.tsx
        │   │   │       └── Testimonials.tsx
        │   │   └── productsPageComponents/
        │   │       ├── CategoriesByAudienceComponent/
        │   │       │   └── CategoriesByAudienceComponent.tsx
        │   │       ├── ProductDetails/
        │   │       │   ├── ProductBlock.tsx
        │   │       │   └── ProductDetails.tsx
        │   │       ├── Products/
        │   │       │   ├── DisplayProducts.tsx
        │   │       │   ├── DrawerOpenButton.tsx
        │   │       │   ├── Products.tsx
        │   │       │   └── ProductsClientAsideNav.tsx
        │   │       └── QuickViewDialog/
        │   │           └── QuickViewDialog.tsx
        │   ├── contexts/
        │   │   ├── cartTogglerStatesContext/
        │   │   │   └── CartTogglerProvider.tsx
        │   │   ├── managePageStatesContext/
        │   │   │   ├── ManagePageContext.tsx
        │   │   │   ├── ManagePageContextProvider.tsx
        │   │   │   └── useManegePageContext.ts
        │   │   ├── productsPageStatesContext/
        │   │   │   └── ProductsPageStatesContext.tsx
        │   │   └── usersPageContext/
        │   │       ├── UsersContextProvider.tsx
        │   │       └── useUsersContext.ts
        │   ├── dashboardComponents/
        │   │   ├── AddProduct/
        │   │   │   ├── AddProduct.tsx
        │   │   │   ├── FeildData.ts
        │   │   │   └── ProductAddFormWrapper.tsx
        │   │   ├── ManageProducts/
        │   │   │   ├── FIlterFields.tsx
        │   │   │   ├── FilterFieldsClient.tsx
        │   │   │   ├── ManageProducts.tsx
        │   │   │   ├── ManageProductsTable.tsx
        │   │   │   ├── Pagination.tsx
        │   │   │   └── ProductsTableClient.tsx
        │   │   ├── Navber/
        │   │   │   └── Navber.tsx
        │   │   ├── OrdersManageTable/
        │   │   │   └── OrdersManageTable.tsx
        │   │   ├── UpdateProduct/
        │   │   │   ├── DateTime.tsx
        │   │   │   ├── ProductInfo.tsx
        │   │   │   ├── UpdateProduct.tsx
        │   │   │   └── UpdateProductClient.tsx
        │   │   └── Users/
        │   │       ├── ActionButtons.tsx
        │   │       ├── SearchClient.tsx
        │   │       ├── Users.tsx
        │   │       └── UsersTable.tsx
        │   ├── hooks/
        │   │   └── useCart.tsx
        │   ├── providers/
        │   │   └── NextAuthProvider.tsx
        │   ├── shared/
        │   │   ├── BannerTitleComponent/
        │   │   │   └── BannerTitleComponent.tsx
        │   │   ├── Footer/
        │   │   │   └── Footer.tsx
        │   │   ├── FormOfProductFields/
        │   │   │   ├── ConditionPartOfForm.tsx
        │   │   │   └── UnConditionPartOfForm.tsx
        │   │   ├── Loader/
        │   │   │   └── Loader.tsx
        │   │   └── Navber/
        │   │       ├── AuthDropdownMenu.tsx
        │   │       ├── AuthMenu.tsx
        │   │       ├── CartMenu.tsx
        │   │       ├── CartTogglerButton.tsx
        │   │       ├── DashboardList.tsx
        │   │       ├── DisplaySearchedProducts.tsx
        │   │       ├── LaptopDesktopMenu.tsx
        │   │       ├── MobileMenu.tsx
        │   │       ├── MobileView.tsx
        │   │       ├── Navber.tsx
        │   │       ├── ProductsCartMenu.tsx
        │   │       └── SearchBar.tsx
        │   ├── Skeletons/
        │   │   ├── ProductLoadingSkeleton.tsx
        │   │   └── ProductsManageSkeleton.tsx
        │   └── utils/
        │       ├── categoriesForAll.ts
        │       ├── decodeParams.ts
        │       ├── filteredDataBySubcategory.ts
        │       ├── getCategories.ts
        │       ├── getNewArrivals.ts
        │       ├── getProductsByAudience.ts
        │       ├── getReviews.ts
        │       ├── getUsers.ts
        │       ├── interfaces.ts
        │       └── loadDropDownMenuCategories.ts
        ├── components/
        │   └── ui/
        │       ├── accordion.tsx
        │       ├── button.tsx
        │       ├── card.tsx
        │       ├── carousel.tsx
        │       ├── checkbox.tsx
        │       ├── combobox.tsx
        │       ├── dialog.tsx
        │       ├── field.tsx
        │       ├── input-group.tsx
        │       ├── input.tsx
        │       ├── label.tsx
        │       ├── navigation-menu.tsx
        │       ├── select.tsx
        │       ├── separator.tsx
        │       ├── sheet.tsx
        │       ├── skeleton.tsx
        │       ├── spinner.tsx
        │       ├── table.tsx
        │       ├── tabs.tsx
        │       └── textarea.tsx
        ├── lib/
        │   ├── dbConnect.tsx
        │   ├── font.ts
        │   └── utils.ts
        └── types/
            └── next-auth.d.ts

