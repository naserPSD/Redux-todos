import { Button } from "../ui/button";
import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const TodoList = () => {
  const todos = useSelector((state) => {
    return state.todosR.todos;
  });
  const navigate = useNavigate();
  return (
    <div className="container mx-auto">
      <p>Total : {todos.length}</p>
      <Button
        onClick={() => navigate(`/create`)}
        className={
          "flex justify-end bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-2 rounded cursor-pointer mr-auto  "
        }
      >
        Add
      </Button>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="  bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
          >
            <Button
              onClick={() => navigate(`/edit/${todo.id}`)}
              className={
                " flex justify-end bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-2 rounded cursor-pointer mr-auto  "
              }
            >
              Edit
            </Button>
            <h3 className="font-semibold text-gray-900">{todo.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{todo.description}</p>
            <p className="text-xs text-blue-600 mt-2">
              Priority: {todo.priority}
            </p>
            <p
              className={`text-xs font-medium ${
                todo.status === "Complete"
                  ? "text-green-600"
                  : todo.status === "Pending"
                    ? "text-yellow-600"
                    : todo.status === "Working"
                      ? "text-blue-600"
                      : todo.status === "Decline"
                        ? "text-red-600"
                        : "Emty"
              }`}
            >
              Status: {todo.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
