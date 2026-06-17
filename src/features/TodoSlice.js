import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [
    {
      id: 1,
      title: "Design UI",
      description: "Create wireframes for the app",
      priority: 3,
      status: "Pending",
    },
    {
      id: 2,
      title: "Setup Redux",
      description: "Configure store and slices",
      priority: 5,
      status: "Working",
    },
    {
      id: 3,
      title: "Setup Redux",
      description: "Configure store and slices",
      priority: 4,
      status: "Complete",
    },
    {
      id: 4,
      title: "Setup Redux",
      description: "Configure store and slices",
      priority: 3,
      status: "Decline",
    },
  ],
};

const todoSlice = createSlice({
  name: "todos",
  initialState: initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.unshift(action.payload);
    },
    deleteTodo: (state, action) => {
      const id = action.payload;
      state.todos = state.todos.filter((todo) => todo.id !== id);
    },
    updateTodo: (state, action) => {
      const { id, title, description, priority, status } = action.payload;
      const existingTodo = state.todos.find((todo) => todo.id === id);
      if (existingTodo) {
        existingTodo.title = title;
        existingTodo.description = description;
        existingTodo.priority = priority;
        existingTodo.status = status;
      }
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const existingTodo = state.todos.find((todo) => todo.id === id);

      if (existingTodo) {
        existingTodo.status = status;
      }
    },
  },
});

export const { addTodo, deleteTodo, updateTodo, updateStatus } =
  todoSlice.actions;
export default todoSlice.reducer;
