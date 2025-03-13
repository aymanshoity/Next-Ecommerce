"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CustomPagination from "@/components/custom-pagination";
import Link from "next/link";


const ItemTable = ({
  data,
  isLoading,
  onPageChange,
}: any) => {
  return (
    <>
    <Card className="shadow-none"> 
      <CardContent className="p-0">
        <Table className="overflow-hidden">
          <TableHeader>
            <TableRow>
              <TableHead className="hidden md:table-cell text-center">ID</TableHead>
              <TableHead className="text-center">Title</TableHead>
              <TableHead className="hidden sm:table-cell text-center">Category</TableHead>
              <TableHead className="hidden md:table-cell text-center">Brand</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody >
            {isLoading &&
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index} className="animate-pulse">
                  <TableCell width={"40%"}>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                  <TableCell>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                  <TableCell>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                  <TableCell>
                    <div className="p-5 bg-gray-400/30 rounded-xl"></div>
                  </TableCell>
                </TableRow>
              ))}
            {!isLoading &&
              data?.data?.map((item: any) => (
                <TableRow key={item.id} >
                  <TableCell className="hidden md:inline text-center">
                    <div className="text-sm text-muted-foreground">
                      {item.id}
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-semibold"><Link href={`/admin/product/item/${item.id}`}>{item.title}</Link></TableCell>
                  <TableCell className="hidden md:table-cell text-center text-muted-foreground">
                    {item?.category?.title}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-center text-muted-foreground">
                    {item?.brand?.title}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
    <CustomPagination data={data} 
    isLoading={isLoading} 
    // onPageChange={onPageChange} 
    />
  </>
  );
};

export default ItemTable;