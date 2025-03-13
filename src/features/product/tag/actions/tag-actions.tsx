import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";
import { z } from "zod"
import { TagType } from "../types/tag-types";
import { toast } from "sonner";
import { redirect } from "next/navigation";


export const fetchTags = async () => {
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/tags/all`, config);
    return response.data;
};

export const createTags = async (values: TagType) => {
    const config = await getConfig();
    try{
        const response = await axios.post(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/tags`, values, config);
        toast.success("Successfully created")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const fetchSingleTags = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
    const [, { id }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/tags/${id}`, config);
    return response.data;
};


export const updateTags = async (id: number, values: TagType) => {
    const config = await getConfig();
    try{
        const response = await axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/tags/${id}`, values, config);
        toast.success("Successfully Updated")
        return response.data;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};


export const deleteTags = async (id: number) => {
    const config = await getConfig();
    try{
        const response = await axios.delete(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/tags/${id}`, config);
        toast.success("Successfully deleted")
        return response;
    }catch(e: any){
        toast.error(e?.response?.data?.message)
    }
};
