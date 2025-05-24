import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';


type bucketItem = {
   id: string,
   name: string,
   price: number,
   quantity: number,
   vat: number,
   discount: number,


}



type WishlistStore = {
   wishBucket: bucketItem[],
   addToBucket: (item: bucketItem) => void,
   removeFromBucket: (id: string) => void,
   
}

export const useWishlistStore = create(subscribeWithSelector(persist
   <WishlistStore>((set, get) =>
   (
      {
         wishBucket: [],
         addToBucket: (item) => {
            const state = get();
            const existingItem = state.wishBucket.find((wishBucketItem) => wishBucketItem.id === item.id);

            if (existingItem) {
               return null
            } else {
               set({ wishBucket: [item, ...state.wishBucket] });
            }

            
         },
         removeFromBucket: (id) => set((state) => {
            return { wishBucket: state.wishBucket.filter((item) => item.id !== id) }
         }),
      }

   ), {
      name: 'wishlist-storage'
   }
   )
))






