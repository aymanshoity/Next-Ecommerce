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
    try {
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/headers/1`, values, config);
        toast.success("Successfully Header Updated")
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};
export const getHeaderData = async () => {
    const config = await getConfig();
    try {
        const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/headers/1`,  config);
      //   console.log
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};

// footer
export const fetchFooters = async ({ queryKey }: { queryKey: [string, {page:number, pageSize:number}] }) => {
   const [, { page,pageSize }] = queryKey;
   // console.log(page,pageSize)
   const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`ecommerce/footerlayouts/all?page=${page}&pageSize=${pageSize}`, config);
   //  console.log(response)
    return response.data?.data;
};

export const updateFooter = async (values:any) => {
    const config = await getConfig();
    try {
        const response = await Axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/footers/1`, values, config);
        toast.success("Successfully Footer Updated")
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};

export const getFooterData = async () => {
    const config = await getConfig();
    try {
        const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `ecommerce/footers/1`,  config);
      //   console.log
        return response.data;
    } catch (e: any) {
        toast.error(e?.response?.data?.message)
    }
};