export const dynamic="force-dynamic";
import { Suspense } from "react";
import { FilterFieldSkeleton, ProductsManageSkeleton } from "@/app/Skeletons/ProductsManageSkeleton";
import FIlterFields from "@/app/dashboardComponents/ManageProducts/FIlterFields";
import Pagination from "@/app/dashboardComponents/ManageProducts/Pagination";
import ManageProductsTable from "@/app/dashboardComponents/ManageProducts/ManageProductsTable";
import { ManagePageContextProvider } from "@/app/contexts/managePageStatesContext/ManagePageContextProvider";

const PaginationSkeleton = () => (
  <div className="flex space-x-2">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="h-8 w-8 rounded bg-slate-200 animate-pulse" />
    ))}
  </div>
);

const page = async({ searchParams}: { searchParams: Promise<{ audience?: string, category?: string, page?: string; }>; }) => {
  const resolvedParams = await searchParams;

  const page = Number(resolvedParams?.page) || 1;
  const targetAudience = resolvedParams?.audience || "";
  const categorySlug = resolvedParams?.category || "";

  const argu = {currentPage: page, limit: 20, targetAudience, categorySlug};
  const key = `${targetAudience}-${categorySlug}-${page}`;

  return (
    <ManagePageContextProvider>
      <div className="w-full pt-5">
         <h2 className='inline-block w-fit text-xl md:text-2xl font-semibold items-center mb-2 md:mb-10'> 📝 <span  className="bg-linear-to-r from-sky-800 via-pink-600 to-blue-600 bg-clip-text text-transparent">Manage products information</span> </h2>
        <div className="w-full flex flex-col md:flex-row md:justify-between items-start md:items-center gap-3 px-3">
          <Suspense fallback={<FilterFieldSkeleton />}>
            <FIlterFields />
          </Suspense>

          <div className="w-fit flex items-center space-x-2">
             <Suspense key={key} fallback={<PaginationSkeleton />}>
               <Pagination argu={argu} />
             </Suspense>
          </div>
        </div>

        <Suspense key={key} fallback={<ProductsManageSkeleton />}>
          <ManageProductsTable argu={argu} />
        </Suspense>
      </div>
    </ManagePageContextProvider>
  );
};

export default page;