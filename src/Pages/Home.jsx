import { useState } from "react";
import { ToDoObject } from "../Interfaces/ToDoObject.js";
import { ToDoCard } from "../Components/ToDoCard.jsx";

function Home() {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState("");
  const [explanation, setExplanation] = useState("");
  const [editId, setEditId] = useState(null);

  const addTodo = () => {
  if (name === "" || explanation === "") return;

  if (editId) {
    setTodos(
      todos.map((todo) => {
        if (todo.id === editId) {
          const updatedTodo = new ToDoObject(
            todo.id,
            name,
            explanation
          );
          updatedTodo.createdAt = todo.createdAt;
          updatedTodo.isCompleted = todo.isCompleted;
          return updatedTodo;
        }
        return todo;
      })
    );
    setEditId(null);
  } else {
    const newTodo = new ToDoObject(
      Date.now(),
      name,
      explanation
    );
    setTodos([...todos, newTodo]);
  }

  setName("");
  setExplanation("");
};


  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const toggleComplete = (id) => {
    setTodos(todos.map((todo) => {
        if (todo.id === id) {
            todo.toggleComplete();
            return Object.assign(Object.create(Object.getPrototypeOf(todo)), todo);
        }
        return todo;
    }));
};

  const editTodo = (todo) => {
    setName(todo.name);
    setExplanation(todo.explanation);
    setEditId(todo.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96 shadow">
        <h1 className="text-xl font-bold mb-4">Todo App</h1>

        <input
          className="border w-full p-2 mb-2"
          placeholder="Görev adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="border w-full p-2 mb-2"
          placeholder="Açıklama"
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
        />

        <button
          onClick={addTodo}
          className="bg-blue-500 text-white w-full p-2 rounded"
        >
          {editId ? "Güncelle" : "Ekle"}
        </button>

        <div className="mt-4">
          {todos.map((todo) => (
            <ToDoCard
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
