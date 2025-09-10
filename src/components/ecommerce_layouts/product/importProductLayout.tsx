"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProductPageLayout,  } from "@/actions/websiteActions/landingpageActions";
import { ProductPages, ProductPagesKey } from '@/utils/components/component-list'
type ProductComponentProps = { id?: string |undefined};

function ImportProductLayout({ id }: ProductComponentProps) {
  console.log(id)
  
  const { data: product_layout,isLoading ,error } = useQuery({
      queryKey: ['product_layout',],
      queryFn: fetchProductPageLayout,
    });

  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product</p>;
const productLayout=String(product_layout?.layout?.name).toLocaleLowerCase().replaceAll(" ","")

  const ProductComponent =  productLayout && ProductPages[productLayout as ProductPagesKey]
    ? ProductPages[productLayout as ProductPagesKey]
    : () => <div>⚠ Missing product Layout ({productLayout})</div>
  console.log("Fetched layout:", productLayout);

  return <div>
      <ProductComponent  productLayout={product_layout}/>
    </div>;
}

export default ImportProductLayout;
