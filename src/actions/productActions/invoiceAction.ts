import Axios from "@/utils/Axios/axios";
import { createClient } from "@/utils/supabase/client";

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

export type OrderPostPayload = {
  invoice_number: string,
  bill: number,
  due: number,
  payment: number,
  discount: number,
  payment_method: string,
  delivery_method: string,
  shippingAddress: {
    phone: string;
    name: string;
    address: string;
    city: string;
    postalCode: string;
    state: string;
    country: string;
  };
  billingAddress: {
    phone: string;
    name: string;
    address: string;
    city: string;
    postalCode: string;
    state: string;
    country: string;
  };
  products: {
    product_variation_id: number;
    price: number;
   quantity: number;
  }[];
};

export const submitOrder = async (
  props: OrderPostPayload
): Promise<any | false> => {
  try {
    const config = await getConfig();
    const response = await Axios.post<any>(`/api/v1/invoice/order`, props, config);
    console.log(response)
    if (response?.status === 201) {
      return response.data[0];
    }
  } catch (error) {
    console.error("Order Submission Error:", error);
    return false;
  }
};

export const get_single_invoice = async ({ queryKey }: { queryKey: [string, { invoice: number}] }) => {
  const [, { invoice }] = queryKey;
  const config = await getConfig();
  console.log(config,invoice)
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `invoice/${invoice}`, config);
   console.log(response)
  if (response.status === 200) {
    return response?.data;
  }

};

export const get_user_invoices = async ({ queryKey }: { queryKey: [string, { page: number, pageSize: number, email: string, phone: string,  }] }) => {
  const [, { page, pageSize, email,phone }] = queryKey;
  const config = await getConfig();
  const response = await Axios.get(process.env.NEXT_PUBLIC_BACKEND_API_URL + `invoice/all?page=${page}&pageSize=${pageSize}&customerEmail=${email}&Phone=${phone}`,config);
  console.log(response)
  if (response.status === 200) {
    return response?.data?.data;
  }
};