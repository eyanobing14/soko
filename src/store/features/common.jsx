import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  isLoading: false,
};

export const commonSlice = createSlice({
  name: "commonslice",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setLoading } = commonSlice.actions;
export default commonSlice.reducer;
