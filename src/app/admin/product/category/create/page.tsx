"use client";
import { useQuery } from '@tanstack/react-query';
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
import { fetchCategories } from '@/features/product/category/actions/category-actions';
import CreateNewCategory from '@/features/product/category/components/create-category';


export default function Page() {
  const { data: categories, isLoading  } = useQuery({ 
      queryKey: ['categories'],
      queryFn: fetchCategories
  });

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Category",link: "/admin/product/category",type: "parent"},
    {name: "Create",link: "#",type: "current"}
  ]
  console.log(categories)
  
  if (isLoading){
    return <div></div>
  }
  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Create New Category</h1>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-2'>
          <CreateNewCategory />
          </div>
        </div>
      </>
  )
}
