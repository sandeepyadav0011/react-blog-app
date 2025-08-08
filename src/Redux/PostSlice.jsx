import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedPost: null,
};

const PostSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload;
    },
    clearSelectedPost: (state) => {
      state.selectedPost = null;
    },
  },
});

export const { setSelectedPost, clearSelectedPost } = PostSlice.actions;

export default PostSlice.reducer;
