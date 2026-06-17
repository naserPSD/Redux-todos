import { BrowserRouter, Routes, Route } from "react-router-dom";
import TodoCreate from "./components/pages/TodoCreate";
import TodoEdit from "./components/pages/TodoEdit";
import TodoList from "./components/pages/TodoList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/create" element={<TodoCreate />} />
        <Route path="/edit/:id" element={<TodoEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
