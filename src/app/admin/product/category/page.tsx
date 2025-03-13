"use client";
import { useQuery } from '@tanstack/react-query';
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
import { fetchCategories } from '@/features/product/category/actions/category-actions';
import CategoryTable from '@/features/product/category/components/category-table';
import { TreeView, TreeDataItem } from '@/components/ui/tree-view';
import { Suspense, useState } from 'react';
import CreateNewCategory from '@/features/product/category/components/create-category';
import { CategoryType } from '@/features/product/category/types/category-types';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import UpdateCategory from '@/features/product/category/components/update-category';
import DeleteCategory from '@/features/product/category/components/delete-category';
import { TreeSelect } from "antd";
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';


export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const { data: categories, isLoading  } = useQuery({ 
      queryKey: ['categories'],
      queryFn: fetchCategories,
  });

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Category",link: "/admin/product/category",type: "current"}
  ]
  
  // Define the onClick function
  const handleClick = (category: any) => {
    // console.log('Category clicked:', category);
    setSelectedCategory(category);
  };

  // Recursive function to add onClick to each category and its children
  const addOnClickToCategories = (categories: any[]): any[] => {
    return categories.map((category: any) => ({
      ...category,
      onClick: () => handleClick(category),
      children: category.children ? addOnClickToCategories(category.children) : null,
    }));
  };

  // Add the onClick function to each category item and its children
  const categoriesWithOnClick = categories ? addOnClickToCategories(categories) : [];


  if (isLoading){
    return <div></div>
  }
  console.log(categoriesWithOnClick)
  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Categories</h1>
          <Link href="/admin/product/category/create"><Button><Plus /> Add new category</Button></Link>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
            <TreeView expandAll={true} data={categoriesWithOnClick} />
            {selectedCategory && <div className='border-l-2 rounded p-4'>
              <h3 className='text-lg font-semibold p-2'> {selectedCategory.title}</h3>
              <Table className='w-fit'>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">slug :</TableCell>
                    <TableCell>{selectedCategory.slug}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Description :</TableCell>
                    <TableCell>{selectedCategory.description}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Created :</TableCell>
                    <TableCell>{selectedCategory.createdAt}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Updated :</TableCell>
                    <TableCell>{selectedCategory.updatedAt}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <div className='flex gap-2 mt-4'>
              {/* <UpdateCategory category={selectedCategory} setSelectedCategory={setSelectedCategory} /> */}
              <Link href={`/admin/product/category/${selectedCategory.id}`}><Button>Update</Button></Link>
              <DeleteCategory category={selectedCategory} setSelectedCategory={setSelectedCategory}/>
              </div>
            </div>}
            {/* <CreateNewCategory /> */}
          </div>
        </div>
      </>
  )
}
