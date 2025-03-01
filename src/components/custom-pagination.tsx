"use client";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";


const CustomPagination = ({
    data,
    isLoading,
    onPageChange,
  }: any) => {
    const totalPages = data?.totalPages || 0;
    const currentPage = data?.currentPage || 1;

    // Determine the range of pages to display
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, startPage + 4);
    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

    if(isLoading){
        return <></>
    }

    return <>
    <Pagination>
        <PaginationContent>
          {currentPage > 1 && (
            <PaginationItem>
              <Button size="sm" variant="ghost" onClick={() => onPageChange(currentPage - 1)}>
                <ChevronLeft />
                {/* Previous */}
              </Button>
            </PaginationItem>
          )}
          {pages.map((page) => (
            <PaginationItem key={page}>
                {page == currentPage ? 
              <Button size="sm" onClick={() => onPageChange(page)}>
                {page}
              </Button> :
              <Button  size="sm" variant="ghost" onClick={() => onPageChange(page)}>
              {page}
            </Button>
                }
            </PaginationItem>
          ))}
          {endPage < totalPages && (
            <>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <Button size="sm" variant="outline" onClick={() => onPageChange(totalPages)}>
                  {totalPages}
                </Button>
              </PaginationItem>
            </>
          )}
          {currentPage < totalPages && (
            <PaginationItem>
              <Button size="sm" variant="ghost" onClick={() => onPageChange(currentPage + 1)}>
                <ChevronRight />
                {/* Next */}
              </Button>
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
      </>
  };
  export default CustomPagination;