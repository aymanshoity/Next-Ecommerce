// import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";
// import { z } from "zod"
import { ItemType } from "../types/types";
import { toast } from "sonner";
// import { redirect } from "next/navigation";


export const fetchItems = async () => {
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/all`, config);
    return response.data;
};

export const createItems = async (values: ItemType) => {
    const config = await getConfig();
    try{
        const response = await axios.post(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products`, values, config);
        toast.success("Successfully created")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const fetchSingleItems = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
    const [, { id }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/${id}`, config);
    return response.data;
};


export const updateItems = async (id: number, values: ItemType) => {
    const config = await getConfig();
    try{
        const response = await axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/${id}`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const deleteItems = async (id: number) => {
    const config = await getConfig();
    try{
        const response = await axios.delete(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/${id}`, config);
        toast.success("Successfully deleted")
        return response;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
