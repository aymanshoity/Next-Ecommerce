// import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";
// import { z } from "zod"
import { CategoryType } from "../types/category-types";
import { toast } from "sonner";
import { redirect } from "next/navigation";


export const fetchCategories = async () => {
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/categories/all`, config);
    return response.data;
};

export const createCategories = async (values: CategoryType) => {
    const config = await getConfig();
    try{
        const response = await axios.post(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/categories`, values, config);
        toast.success("Successfully created")
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
    return redirect("/admin/product/category");
};


export const fetchSingleCategories = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
    const [, { id }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/categories/${id}`, config);
    return response.data;
};


export const updateCategories = async (id: number, values: CategoryType) => {
    const config = await getConfig();
    try{
        const response = await axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/categories/${id}`, values, config);
        toast.success("Successfully Updated")
        // return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
    return redirect("/admin/product/category");
};


export const deleteCategories = async (id: number) => {
    const config = await getConfig();
    try{
        const response = await axios.delete(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/categories/${id}`, config);
        toast.success("Successfully deleted")
        return response;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
