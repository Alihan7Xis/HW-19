import { createSlice } from "@reduxjs/toolkit";

interface ThemeProps {
  theme: "light" | "dark";
}

const init: ThemeProps = {
  theme: "dark",
};

export const themeSlice = createSlice({
  name: "тема",
  initialState: init,
  reducers: {
    changeTheme: (state, action) => {
      const { payload } = action;
      state.theme = payload;
    },
  },
});

export const { changeTheme } = themeSlice.actions;

export default themeSlice.reducer;
