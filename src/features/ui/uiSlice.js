import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    splash: true, // show splash at app start
  },
  reducers: {
    hideSplash(state) { state.splash = false; },
    showSplash(state) { state.splash = true; },
  },
});

export const { hideSplash, showSplash } = uiSlice.actions;
export default uiSlice.reducer;
