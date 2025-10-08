import { createSlice } from "@reduxjs/toolkit";

interface TodoTypes {
  id: number;
  todo: string;
  isCompleted: boolean;
}

const initialState: TodoTypes[] = [];

export const todoSlice = createSlice({
  name: "todos",
  initialState: initialState,
  reducers: {
    addNewTodo(state, action) {
      const { payload } = action;
      state.push(payload);
    },
    toggleTodo(state, action) { 
      const { payload } = action;
     return state.map((el)=>{
        if(el.id === payload){
          return {...el, isCompleted: !el.isCompleted}
        }
        return el;
      })
  }
}})

export const { addNewTodo,toggleTodo } = todoSlice.actions;

export default todoSlice.reducer;
