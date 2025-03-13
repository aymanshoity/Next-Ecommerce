import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";
import { z } from "zod"
import { FormSchemaType } from "../types/attribute-types";
import { encodedRedirect } from "@/utils/utils";
import { redirect } from "next/navigation";
import { toast } from "sonner";


export const fetchProductAttributes = async ({ queryKey }: { queryKey: [string, { page: number; pageSize: number }] }) => {
    const [, { page, pageSize }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/all?page=${page}&pageSize=${pageSize}`, config);
    return response.data;
};

export const createProductAttributes = async (values: FormSchemaType) => {
    const config = await getConfig();
    try{
        const response = await axios.post(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes`, values, config);
        toast.success("Successfully created")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const fetchSingleProductAttributes = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
    const [, { id }] = queryKey;
    const config = await getConfig();
    try{
        const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/${id}`, config);
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const updateProductAttributes = async (id: number, values: FormSchemaType) => {
    const config = await getConfig();
    try{
        const response = await axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/${id}`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};

export const deleteProductAttributes = async (id: number) => {
    const config = await getConfig();
    try{
        const response = await axios.delete(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/${id}`, config);
        toast.success("Successfully deleted")
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
    return redirect("/admin/product/attribute");
};
