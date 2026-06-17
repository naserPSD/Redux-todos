import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { addTodo } from "@/features/TodoSlice";
const TodoCreate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    status: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTodo({ ...form }));
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <lebel className="flex justify-start font-semibold text-black-100">
          Title
        </lebel>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border rounded p-2"
          required
        />
        <lebel className=" flex justify-start font-semibold text-black-100">
          Description
        </lebel>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border rounded p-2"
        />
        <lebel className="flex justify-start font-semibold text-black-100">
          Priority
        </lebel>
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
        <lebel className="flex justify-start font-semibold text-black-100">
          Working Status
        </lebel>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border rounded p-2"
          required
        >
          <option value="">-- Select Working Status --</option>
          <option>Pending</option>
          <option>Working</option>
          <option>Complete</option>
          <option>Decline</option>
        </select>

        <Button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add Todo
        </Button>
      </form>
    </div>
  );
};

export default TodoCreate;
