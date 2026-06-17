import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { updateTodo, deleteTodo } from "@/features/TodoSlice";
import { Button } from "../ui/button";

const TodoEdit = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // specific id ta ane

  const todo = useSelector((state) =>
    state.todosR.todos.find((todos) => {
      return todos.id === Number(id);
    }),
  );

  const [form, setForm] = useState({
    title: todo?.title || "",
    description: todo?.description || "",
    priority: todo?.priority || "",
    status: todo?.status || "",
  });
  // const [form, setForm] = useState({
  //   title: "",
  //   description: "",
  //   priority: "",
  //   status: "",
  // });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateTodo({ ...form }));
    navigate("/");
  };

  const handleDelete = () => {
    dispatch(deleteTodo(Number(id)));
    navigate("/");
  };

  if (!todo) return <p className="p-6">Todo not found!</p>;

  return (
    <div className="max-w-md mx-auto p-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-gray-700">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="border rounded p-2"
          required
        />

        <label className="text-xs font-semibold text-gray-700">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="border rounded p-2"
        />

        <label className="text-xs font-semibold text-gray-700">Priority</label>
        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="border rounded p-2"
          required
        >
          <option value="">-- Select Priority --</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <label className="text-xs font-semibold text-gray-700">
          Working Status
        </label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border rounded p-2"
          required
        >
          <option value="">-- Select Status --</option>
          <option value="Pending">Pending</option>
          <option value="Working">Working</option>
          <option value="Complete">Complete</option>
          <option value="Decline">Decline</option>
        </select>

        <div className="flex gap-2">
          <Button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
          >
            Update
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded w-full"
          >
            Delete
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TodoEdit;
