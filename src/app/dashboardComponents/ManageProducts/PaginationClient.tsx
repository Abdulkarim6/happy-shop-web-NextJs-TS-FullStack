"use client";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

const PaginationClient = ({currentPage, totalPages} : {currentPage: number, totalPages: number}) => {
   const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const searchParams = useSearchParams();

    const handlePageChange = (newPage: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", newPage.toString());
      startTransition(() => {
        router.push(`?${params.toString()}`, { scroll: false });
      });
    };
    

    let pages: (number | "...")[] = [];
    
    // If total <= 5, show all pages
    if (totalPages <= 5) {
     Array.from({ length: totalPages }, (_, i) => pages.push(i + 1));
    }
    // CASE 1: Current near the start (1,2,3)
   else if (currentPage <= 3) {
    pages =  [1, 2, 3, 4, "...", totalPages];
   }
   // CASE 2: Current near the end
   else if (currentPage >= totalPages - 2) {
    pages =  [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
   }
   else{
   // CASE 3: Middle position
   pages= [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
   }

    return (
    <>
        <Button variant="outline" disabled={isPending || currentPage === 1} buttonSize={'sm'}
          onClick={() => handlePageChange(currentPage - 1)}
          > <ChevronLeft className='size-7'/>
        </Button>

        {pages.map((p, i) =>
          p === "..." ? (
            <span key={i} className="px-2">…</span>
          ) : (
            <Button
              key={i}
              disabled={isPending || currentPage === p}
              variant={p === currentPage ? "default" : "outline"}
              onClick={() => handlePageChange(p)}
              buttonSize={'sm'}
            >
              {p}
            </Button>
          )
        )}
  
        <Button variant="outline" disabled={isPending || currentPage >= totalPages} buttonSize={'sm'}
          onClick={() => handlePageChange(currentPage + 1)}
          > <ChevronRight className='size-7'/>
        </Button> 
    </>
    );
};

export default PaginationClient;