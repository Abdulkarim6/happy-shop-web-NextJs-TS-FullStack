"use client";
import { CategoriesByAudienceType, CategoriesForAllType } from '@/app/utils/interfaces';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

const FIlterFieldsClient = ({categoriesForAll}:{categoriesForAll:CategoriesForAllType[]}) => {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const searchParams = useSearchParams();

    const audience = searchParams.get("audience") || "";
    const selectedCategorySlug = searchParams.get("category") || "";

    const handleFilterChange = (key: "audience" | "category", value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      
      if (key === "audience") { params.delete("category") };
      
      if (value && value !== "all") { params.set(key, value) } else { params.delete(key) };
      params.delete("page");
    
      startTransition(() => {
        router.push(`?${params.toString()}`, { scroll: false });
      });
    };

    const categoriesByAudience = categoriesForAll?.find(c => c.targetAudience === audience)?.[audience as keyof CategoriesForAllType] as CategoriesByAudienceType[];
    return (
        <div className='flex space-x-3 items-center'>
            <h5 className='text-lg md:text-xl font-medium md:font-semibold'>Filters:</h5>
            <Select name="audience" value={audience} disabled={isPending} onValueChange={(value) => handleFilterChange("audience", value)}>
            <SelectTrigger className="w-full border-slate-500" size='sm'>
             <SelectValue placeholder="Audience"/>
            </SelectTrigger>
            <SelectContent >
             <SelectGroup>
              <SelectItem value="all">All</SelectItem>
              {categoriesForAll?.map((single, i) =>(
                <SelectItem key={i} value={single?.targetAudience}>{single?.targetAudience}</SelectItem>
              ))}
             </SelectGroup>
            </SelectContent>
           </Select>

           <Select name="categorySlug" value={selectedCategorySlug} disabled={!audience || isPending}  onValueChange={(value) => handleFilterChange("category", value)}>
            <SelectTrigger className="w-full border-slate-500" size='sm'>
             <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent >
             <SelectGroup>
              <SelectItem value="all">All Categories</SelectItem>
              {categoriesByAudience?.map((single, i) =>(
                <SelectItem key={i} value={single?.categorySlug}>{single?.categoryTitle}</SelectItem>
              ))}
            </SelectGroup>
            </SelectContent>
           </Select>
        </div>
    );
};

export default FIlterFieldsClient;