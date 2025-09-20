import { ecommerce } from "@/store/store";
import type { TagManagerArgs } from "react-gtm-module";

declare global {
  interface Window {
    dataLayer: any[];
  }
}

let gtm: typeof import("react-gtm-module") | null = null;

export const getGTM = async () => {
  if (!gtm && typeof window !== "undefined") {
    const mod = await import("react-gtm-module");
    gtm = mod;
    gtm.initialize({
      gtmId: process.env.NEXT_PUBLIC_GTM_ID as string,
    } as TagManagerArgs);
  }

  return gtm;
};

export const pushToDataLayer = (obj: Record<string, any>) => {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(obj);
  }
}

// Create Shop Page Event

export const pushViewItemList = (
  categoryId: string,
  categoryName: string,
  products: Array<{
    id: number,
    index?: number,
    name: string,
    price: number,
    brand?: string,
    vat?: number,
    discount?: number,
  }>
) => {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: "view_item_list",
    ecommerce: {
      categoryId: categoryId,
      categoryName: categoryName,
      items: products.map((p, i) => ({
        item_id: p.id,
        item_name: p.name,
        price: p.price,
        index: i + 1,
        brand: p.brand,
        vat: p.vat,
        discount: p.discount,
      })),
    }
  })
}
export const pushViewItem = (product: {
  id: number,
  name: string,
  price: number,
  brand?: string,
  vat?: number,
  categoryId: string,
  categoryName: string,
  discount?: number,
}
) => {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: "view_item",
    ecommerce: {

      items: {
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        brand: product.brand,
        vat: product.vat,
        categoryId: product.categoryId,
        categoryName: product.categoryName,
        discount: product.discount,
      },
    }
  })
}
export const pushAddToCart = (product: {
  id: number;
  name: string;
  price: number;
  variation?: string;
  quantity: number;
  is_vat_included?: boolean;
  vat?: number;
  discount?: number;
  image?: string;
}) => {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "add_to_cart",
      ecommerce: {
        currency: "BDT", // change dynamically if needed
        items: [
          {
            item_id: product.id,
            item_name: product.name,
            item_variant: product.variation,
            price: product.price,
            quantity: product.quantity,
            is_vat_included: product.is_vat_included,
            vat: product.vat,
            discount: product.discount,
            image_url: product.image,
          },
        ],
      },
    });
  }
};

export const pushCartViewItemList = (
  products: Array<{
    id: number;
    name: string;
    price: number;
    variation?: string;
    quantity: number;
    is_vat_included?: boolean;
    vat?: number;
    discount?: number;
    image?: string;
  }>
) => {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: "cart_view_item_list",
    ecommerce: {
      items: products.map((p, i) => ({
        id: p?.id,
        name: p?.name,
        price: p.price,
        variation: p?.variation,
        quantity: p?.quantity,
        is_vat_included: p?.is_vat_included,
        vat: p.vat,
        discount: p.discount,
        image: p?.image,

      })),
    }
  })
}

export const pushRemoveCartItem = (product: {
  id: number;
  name: string;
  price: number;
  variation?: string;
  quantity: number;
  is_vat_included?: boolean;
  vat?: number;
  discount?: number;
  image?: string;
}
) => {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: "remove_cart_item",
    ecommerce: {
      items: {
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        vat: product.vat,
        discount: product.discount,
        quantity: product.quantity,
        variation: product.variation,
        is_vat_included: product.is_vat_included,
        image: product.image,
      },
    }
  })
}
export const pushToCheckout = (
  invoice_number: string,
  date: string,
  bill: number,
  payment: number,
  due: number,
  discount: number,
  payment_method: string,
  shipping_method: string,
  currency: string,
  user_name: string,
  user_email: string,
  user_phone: string,
  user_address: string,
  products: Array<{
    product_variation_id: number;
    price: number;
    quantity: number;
    
  }>
) => {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: "checkout",
    ecommerce: {
      invoice_number: invoice_number,
      date: date,
      bill: bill,
      payment: payment,
      due: due,
      discount: discount,
      payment_method: payment_method,
      shipping_method: shipping_method,
      currency: currency,
      user_name: user_name,
      user_email: user_email,
      user_phone: user_phone,
      user_address: user_address,
      items: products.map((item, index) => ({
        product_variation_id: item?.product_variation_id,
        price: item?.price,
        quantity: item?.quantity,
      })),
    }
  })
}