import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserInfo {
   name: string,
   email: string,
   phone: string,
   gender: string,
   address1: string;
   country1: string;
   state1: string;
   city1: string;
   postalCode1: string;
   address2: string;
   country2: string;
   state2: string;
   city2: string;
   postalCode2: string;
}

interface UserState {
   userInfo: UserInfo |null,
   is_authenticated: boolean
}
const initialState: UserState = {
   userInfo: {
    name: '',
    email: '',
    phone: '',
    gender: '',
    address1: '',
    country1: '',
    state1: '',
    city1: '',
    postalCode1: '',
    address2: '',
    country2: '',
    state2: '',
    city2: '',
    postalCode2: '',
  },
   is_authenticated: false

}
const userSlice = createSlice({
   name: 'user',
   initialState,
   reducers: {
      login: (state, action: PayloadAction<string>) => {
         state.userInfo.email = action.payload;
         state.is_authenticated = true
      },
      logout: (state) => {
         // state.userInfo = initialState.userInfo;;
         state.is_authenticated = false
      },
      updateUserProfile: (state, action: PayloadAction<Partial<UserInfo>>) => {
         if (state.userInfo) {
            state.userInfo = {
               ...state.userInfo,
               ...action.payload,
            }
         };
      },


   }
})

export const { login, logout, updateUserProfile } = userSlice.actions;
export default userSlice.reducer;