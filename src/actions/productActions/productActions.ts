import Axios from "@/utils/Axios/axios";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();
// Add types for config and response
const getConfig = async (): Promise<{ headers: { Authorization: string } }> => {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  return {
    headers: {
      Authorization: `Token ${token}`,
    },
  };
};

type GetAllProductsProps = {
  page?: number;
  pageSize?: number;
  [key: string]: any; // for any additional query params
};



// If you know the response type, replace `any` with your type/interface
export const getAllProducts = async (
  props: GetAllProductsProps = {}
): Promise<any | false> => {
  const { page = 1, pageSize = 3, } = props;

  try {
    const config = await getConfig();
    const response = await Axios.get<any>(`products/all?page=${page}&pageSize=${pageSize}}`, config);
    if (response?.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.log(error)
    return false;
  }
};



export const get_all_products = async ({ queryKey }: { queryKey: [string, { page: number, pageSize: number, category: string, brand: string, attributeArray: string[], min: number, max:number }] }) => {
  const [, { page, pageSize, category, brand, attributeArray, min, max }] = queryKey;
  const config = await getConfig();
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `products/shop?page=${page}&pageSize=${pageSize}&category=${category}&brand=${brand}&attributeArray=${attributeArray}&min=${min}&max=${max}`);
  // console.log(response)
  if (response.status === 200) {
    return response?.data;
  }
};

type GetSingleProductsProps = {
  id: number;
};

export const getSingleProduct = async (props: GetSingleProductsProps): Promise<any | false> => {
  const { id } = props;
  console.log(id,props)

  try {
    const config = await getConfig();
    const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `products/shop/${id}`, config);
    if (response?.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.log(error);
    return false;
  }
};

export const get_single_products = async ({ queryKey }: { queryKey: [string, { id: number}] }) => {
  const [, { id }] = queryKey;
  const config = await getConfig();
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `products/shop/${id}`, config);
  // console.log(response)
  if (response.status === 200) {
    return response?.data;
  }

};


export const get_all_categories = async () => {
  const config = await getConfig();
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `products/categories/all`, config);
  // console.log(response)
  if (response.status === 200) {
    return response?.data;
  }

};


export const get_all_filters = async ({ queryKey }: { queryKey: [string, {category: string, brand: string }] }) => {
  const [, {category, brand }] = queryKey;
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `products/shop/filters?category=${category}&brand=${brand}`);
  // console.log(response)
  if (response.status === 200) {
    return response?.data;
  }
};


export const get_all_attributes = async () => {
  const config = await getConfig();
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `products/attributes/all?page=1&pageSize=10000`);
  // console.log(response)
  if (response.status === 200) {
    return response?.data;
  }
};