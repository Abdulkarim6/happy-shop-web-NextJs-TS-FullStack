import Banner from "./components/homeComponents/Banner/Banner";
import Categories from "./components/homeComponents/Categories/Categories";
import CustomerBenefits from "./components/homeComponents/CustomerBenefits/CustomerBenefits";
import NewArrivals from "./components/homeComponents/NewArrivals/NewArrivals";
import Blog from "./components/homeComponents/Blog/Blog";
import StylishLooks from "./components/homeComponents/StylishLooks/StylishLooks";
import Testimonials from "./components/homeComponents/Testimonials/Testimonials";
import { Suspense } from "react";
import CategoriesSkeleton from "./Skeletons/CategoriesSkeleton";
import NewArrivalsSkeleton from "./Skeletons/NewArrivalsSkeleton";
import TestimonialsSkeleton from "./Skeletons/TestimonialSkeleton";

export default function Home() {
  return (
    <section className="w-full mx-auto">
      <Banner />
      <CustomerBenefits />
      <Suspense fallback={<NewArrivalsSkeleton />}> <NewArrivals /> </Suspense>
      <Suspense fallback={<CategoriesSkeleton />}> <Categories /> </Suspense>
      <StylishLooks />
      <Blog />
      <Suspense fallback={<TestimonialsSkeleton count={3} />}> <Testimonials path="homePage" /> </Suspense>
    </section>
  );
}
