import Axios from "@/utils/Axios/axios";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

const getConfig = async (): Promise<{ headers: { Authorization: string } }> => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const token = session?.access_token;
  return {
    headers: {
      Authorization: `Token ${token}`,
    },
  };
};

export type OrderPostPayload = {
  shippingAddress: {
    phone: string;
    name: string;
    address: string;
    city: string;
    postalCode: string;
    state: string;
    country: string;
  };
  products: {
    id: number;
    product_unit_price: number;
    product_quantity: number;
  }[];
};

export const submitOrder = async (
  props: OrderPostPayload
): Promise<any | false> => {
  try {
    const config = await getConfig();
    const response = await Axios.post<any>(`/api/v1/orders`, props, config);
    console.log(response)
    if (response?.status === 201) {
      return response.data;
    }
  } catch (error) {
    console.error("Order Submission Error:", error);
    return false;
  }
};
