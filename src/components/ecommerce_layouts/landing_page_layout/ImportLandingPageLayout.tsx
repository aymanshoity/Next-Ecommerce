"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import {  fetchHomePageLayout, fetchShopPageLayout,  } from "@/actions/websiteActions/landingpageActions";
import {  LayoutKey,Layouts} from '@/utils/components/component-list'


function ImportLandingPageLayout() {
const page=1;
const pageSize=10;
  
  const { data: homepage_layout,isLoading ,error } = useQuery({
      queryKey: ['homepage_layout', { page, pageSize }],
      queryFn: fetchHomePageLayout,
    });
console.log(homepage_layout)
  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product</p>;
const homepageLayout=String(homepage_layout?.layout?.name).toLocaleLowerCase().replaceAll(" ","").replace('&',"")
console.log(homepage_layout)
  const HomePageComponent =  homepageLayout && Layouts[homepageLayout as LayoutKey]
    ? Layouts[homepageLayout as LayoutKey]
    : () => <div>⚠ Missing home page Layout ({homepageLayout})</div>
  console.log("Fetched layout:", homepageLayout);

  return <div>
      <HomePageComponent  />
    </div>;
}

export default ImportLandingPageLayout;
