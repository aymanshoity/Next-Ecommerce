import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";
import { z } from "zod"
import { FormSchemaType } from "../types/attribute-variation-types";


export const fetchProductAttributeVariations = async ({ queryKey }: { queryKey: [string, { page: number; pageSize: number }] }) => {
    const [, { page, pageSize }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes//variations/all?page=${page}&pageSize=${pageSize}`, config);
    return response.data;
};

export const createProductAttributeVariations = async (values: FormSchemaType) => {
    const config = await getConfig();
    const response = await axios.post(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/variations`, values, config);
    return response.data;
};


export const fetchSingleProductAttributeVariations = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
    const [, { id }] = queryKey;
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/variations/${id}`, config);
    return response.data;
};


export const updateProductAttributeVariations = async (id: number, values: FormSchemaType) => {
    const config = await getConfig();
    const response = await axios.patch(process.env.NEXT_PUBLIC_BACKEND_API_URL+`products/attributes/variations/${id}`, values, config);
    return response.data;
};
