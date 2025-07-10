import { createSlice,PayloadAction } from "@reduxjs/toolkit";

interface UserInfo {
   id: string,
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
   userInfo: UserInfo | null,
   is_authenticated: boolean
}
const initialState: UserState = {
   userInfo: null,
   is_authenticated: false

}
const userSlice = createSlice({
   name: 'user',
   initialState,
   reducers: {
      login: (state, action:PayloadAction<UserInfo>) => {
         state.userInfo = action.payload;
         state.is_authenticated = true
      },
      logout: (state) => {
         state.userInfo = null;
         state.is_authenticated = false
      },
      updateUserProfile: (state, action:PayloadAction<Partial<UserInfo>>) => {
         if(state.userInfo){
            state.userInfo={
               ...state.userInfo,
               ...action.payload,
            }
         };
      },
     

   }
})

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;