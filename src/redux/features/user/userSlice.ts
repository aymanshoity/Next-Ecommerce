import { createSlice } from "@reduxjs/toolkit";

interface UserInfo {
   id: string,
   name: string,
   email: string,
   phone: string,
   gender: string,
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
      login: (state, action) => {
         state.userInfo = action.payload;
         state.is_authenticated = true
      },
      logout: (state) => {
         state.userInfo = null;
         state.is_authenticated = false
      }

   }
})

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;