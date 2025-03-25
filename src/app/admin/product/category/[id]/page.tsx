"use client";
import { useQuery } from '@tanstack/react-query';
import CustomBreadcrumb, { breadcrumbSchemaType} from '@/components/custom-breadcrumb';
import { fetchSingleCategories } from '@/features/product/category/actions/category-actions';
// import CreateNewCategory from '@/features/product/category/components/create-category';
import { useParams } from 'next/navigation';
import UpdateCategory from '@/features/product/category/components/update-category';


export default function Page() {
  const { id } = useParams()
  const { data: category, isLoading  } = useQuery({ 
      queryKey: ['singleCategory',{ id: Number(id) }],
      queryFn: fetchSingleCategories,
      refetchOnWindowFocus: true,
  });

  if (isLoading){
    return <div></div>
  }

  const breadcrumbData: breadcrumbSchemaType[] = [
    {name: "Product", link: "#", type: "parent"},
    {name: "Category",link: "/admin/product/category",type: "parent"},
    {name: category.title, link: "#",type: "current"}
  ]
  
  return (
    <>
        <CustomBreadcrumb breadcrumb={breadcrumbData}/>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-row gap-4 ">
          <h1 className="text-xl font-semibold flex-1">Update {category.title}</h1>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-2'>
          <UpdateCategory category={category} />
          </div>
        </div>
      </>
  )
}
