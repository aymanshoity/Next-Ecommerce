import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type wishBucketItem = {
   id: number,
   name: string,
   price: number,
   quantity: number,
   vat: number,
   discount: number,
   image:string,
}
type wishBucketState = {
   wishBucket: wishBucketItem[],
}
const initialState: wishBucketState = {
   wishBucket: [],
}

const wishBucketSlice = createSlice({
   name: 'wishBucket',
   initialState,
   reducers: {
      addToWishBucket: (state, action: PayloadAction<wishBucketItem>) => {
         const existingItem = state.wishBucket.find(wishBucket_item => wishBucket_item.id === action.payload.id)
         if (!existingItem) {
           state.wishBucket = [...state.wishBucket, action.payload];
         }
      },
      // functions for single item removing from the wishBucket
      removeItemFromWishBucket: (state, action: PayloadAction<wishBucketItem>) => {
         state.wishBucket = state.wishBucket.filter(item => String(item.id) !== String(action.payload.id));    
      },

   }
});



export const { addToWishBucket, removeItemFromWishBucket } = wishBucketSlice.actions;
export default wishBucketSlice.reducer;
export type { wishBucketItem };
