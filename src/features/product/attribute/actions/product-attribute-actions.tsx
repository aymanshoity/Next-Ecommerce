import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { getConfig } from "@/utils/axios-header-config";


export const fetchProductAttributes = async () => {
    const config = await getConfig();
    const response = await axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL+'products/attributes/all?page=1&pageSize=3', config);
    return response.data;
  };
  
