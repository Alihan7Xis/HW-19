import { createSlice } from "@reduxjs/toolkit";

interface BashtapkyAbalTypes {
  lang: "RU" | "EN" | "KG";
}

const bashtapkyAbal: BashtapkyAbalTypes = {
  lang: "KG",
};

export const langSlice = createSlice({
  name: "yazik",
  initialState: bashtapkyAbal,
  reducers: {
    changeLanguage: (state, action) => {
      const { payload } = action;
      state.lang = payload;
    },
  },
});

export default langSlice.reducer;
