import { createSlice } from "@reduxjs/toolkit";

//importamos el tipo UserType
import type { UserType } from "../types/types";

interface AuthState {
  userType: UserType;
}

//declaramos el estado inicial de como entra el usuario con userType como "admin"
const initialState: AuthState = {
  userType: "admin"
};

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    toggleUserType: (state) => {
      state.userType = state.userType === "admin" ? "user" : "admin";
    }
  }
});

export const { toggleUserType } = authSlice.actions;
export default authSlice.reducer;