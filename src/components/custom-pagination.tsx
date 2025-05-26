"use client";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";


const CustomPagination = ({
    data,
    isLoading
  }: any) => {

    // const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const createQueryString = useCallback(
      (name: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set(name, value)
   
        return params.toString()
      },
      [searchParams]
    )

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
              <Link href={`${pathname}?${createQueryString('page', (currentPage - 1).toString())}`} passHref>
                <Button className="cursor-pointer" size="sm" variant="ghost"><ChevronLeft /></Button>
              </Link>
            </PaginationItem>
          )}
          {pages.map((page) => (
            <PaginationItem key={page}>
                {page == currentPage ? 
              <Link href={`${pathname}?${createQueryString('page', page.toString())}`} passHref>
                <Button className="cursor-pointer" size="sm">
                  {page}
                </Button>
              </Link> :
              <Link href={`${pathname}?${createQueryString('page', page.toString())}`} passHref>
                <Button className="cursor-pointer"  size="sm" variant="ghost">
                  {page}
                </Button>
              </Link>
                }
            </PaginationItem>
          ))}
          {endPage < totalPages && (
            <>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
              <Link href={`${pathname}?${createQueryString('page', totalPages.toString())}`} passHref>
                <Button size="sm"  className="cursor-pointer" variant="outline">
                  {totalPages}
                </Button>
              </Link>
              </PaginationItem>
            </>
          )}
          {currentPage < totalPages && (
            <PaginationItem>
              <Link href={`${pathname}?${createQueryString('page', (currentPage + 1).toString())}`} passHref>
              <Button className="cursor-pointer" size="sm" variant="ghost" ><ChevronRight /></Button>
              </Link>
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
      </>
  };
  export default CustomPagination;