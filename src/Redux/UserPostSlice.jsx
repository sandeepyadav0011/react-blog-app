import { createSlice } from "@reduxjs/toolkit";

const initialStateUserPost = {
  userPost: [],
};

const UserPostSlice = createSlice({
  name: "userPost",
  initialState: initialStateUserPost, 
  reducers: {
    setUserPost: (state, action) => {
      state.userPost = action.payload;
    },
    clearUserPost: (state) => {
      state.userPost = [];
    },
  },
});

export const { setUserPost, clearUserPost } = UserPostSlice.actions;

export default UserPostSlice.reducer;
