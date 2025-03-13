import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";
import { z } from "zod"
import { BrandType } from "../types/types";
import { toast } from "sonner";
import { redirect } from "next/navigation";


export const fetchBrands = async () => {
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/brands/all`, config);
    return response.data;
};

// export const fetchBrandsWithoutPagination = async () => {
//     const config = await getConfig();
//     const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/brands/all`, config);
//     return response.data;
// };

export const createBrands = async (values: BrandType) => {
    const config = await getConfig();
    try{
        const response = await axios.post(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/brands`, values, config);
        toast.success("Successfully created")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const fetchSingleBrands = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
    const [, { id }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/brands/${id}`, config);
    return response.data;
};


export const updateBrands = async (id: number, values: BrandType) => {
    const config = await getConfig();
    try{
        const response = await axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/brands/${id}`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const deleteBrands = async (id: number) => {
    const config = await getConfig();
    try{
        const response = await axios.delete(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/brands/${id}`, config);
        toast.success("Successfully deleted")
        return response;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
