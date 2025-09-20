import Axios from "@/utils/Axios/axios";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";

const supabase = createClient();
// Add types for config and response
const getConfig = async (): Promise<{ headers: { Authorization: string } }> => {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// header
export const fetchHeaders = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
   const [, { page,pageSize }] = queryKey;
   // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/headerlayouts/all?page=${page}&pageSize=${pageSize}`, config);
   //  console.log(response)
    return response.data?.data;
};

export const updateHeader = async (values:any) => {
    const config = await getConfig();
    // console.log(values)
    try {
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/headers/4`, values, config);
        toast.success("Successfully Header Updated")
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};
export const getHeaderData = async () => {
    const config = await getConfig();
    try {
        const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/headers/all?page=1&pageSize=3`,  config);
        // console.log(response)
        return response?.data?.data[0];
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};

export const fetchHeaderMenusItems = async ({ queryKey }: { queryKey: [string, {id:number}] }) => {
   const [, { id }] = queryKey;
    // console.log(id)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/menus/${id}`, config);
    // console.log(response.data)
    return response.data;
};
// footer
export const fetchFooterMenusItems = async ({ queryKey }: { queryKey: [string, {id:number}] }) => {
   const [, { id }] = queryKey;
    // console.log(id)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/menus/${id}`, config);
    // console.log(response.data)
    return response.data;
};
// footer
export const fetchFooters = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
   const [, { page,pageSize }] = queryKey;
   // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/footerlayouts/all?page=${page}&pageSize=${pageSize}`, config);
    // console.log(response.data)
    return response.data?.data;
};

export const updateFooter = async (values:any) => {
    const config = await getConfig();
    try {
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/footers/3`, values, config);
        toast.success("Successfully Footer Updated")
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};

export const getFooterData = async () => {
    const config = await getConfig();
    try {
        const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/footers/3`,  config);
      //   console.log
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};

// shop
export const fetchAllShops = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
   const [, { page,pageSize }] = queryKey;
   // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/shoplayouts/all?page=${page}&pageSize=${pageSize}`, config);
   //  console.log(response)
    return response.data?.data;
};


export const fetchSingleShop = async ({ queryKey }: { queryKey: [string, {id:number,}] }) => {
   const [, { id }] = queryKey;
//    console.log(id )
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/shoplayouts/${id}`, config);
   //  console.log(response)
    return response.data?.data;
};
export const updateShopPageLayout = async (values: any) => {
    const config = await getConfig();
    // const values={shop_layout_id:id}
    try{
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/shops/1`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
export const fetchShopPageLayout = async () => {
   
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/shops/1`, config);
    // console.log(response)
    return response.data;
};

// shop page card
export const updateShopPageCardLayout = async (values:any) => {
    const config = await getConfig();
    try{
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/product-cards/1`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
export const fetchShopPageCardLayout = async () => {
   
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/product-cards/1`, config);
    // console.log(response)
    return response.data;
};


// product
export const fetchAllProductPages = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
   const [, { page,pageSize }] = queryKey;
   // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/productpagelayouts/all?page=${page}&pageSize=${pageSize}`, config);
   //  console.log(response)
    return response.data?.data;
};
export const fetchSingleProductPage = async ({ queryKey }: { queryKey: [string, {id:number,}] }) => {
   const [, { id }] = queryKey;
//    console.log(id )
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/productpagelayouts/${id}`, config);
   //  console.log(response)
    return response.data?.data;
};

export const updateProductPageLayout = async (values:any) => {
    const config = await getConfig();
    try{
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/product-pages/1`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
export const fetchProductPageLayout = async () => {
   
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/product-pages/1`, config);
    // console.log(response)
    return response.data;
};

// sidebar 
export const fetchSidebarMenusItems = async ({ queryKey }: { queryKey: [string, {id:number}] }) => {
   const [, { id }] = queryKey;
    // console.log(id)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/menus/${id}`, config);
    // console.log(response.data)
    return response.data;
};

// Layout
export const fetchAllHomePageLayouts = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
  
    const [, { page,pageSize }] = queryKey;
    // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/homepage-layouts/all?page=1&pageSize=10`, config);
    //  console.log(response?.data?.data)
    return response?.data?.data;
};
export const fetchHomePageLayout = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
  
    const [, { page,pageSize }] = queryKey;
    // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/homepage/all?page=${page}&pageSize=${pageSize}`, config);
    //  console.log(response?.data?.data)
    return response?.data?.data[0];
};

export const updateLayout = async (values:any) => {
    const config = await getConfig();
    // const values={product_page_layout_id:id}
    try{
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/homepage/1`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};