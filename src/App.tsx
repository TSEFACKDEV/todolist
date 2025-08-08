import React, { useState, useEffect } from "react";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};


const App = () => {
  // Charger les todos depuis le localStorage au démarrage
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [inputText, setInputText] = useState<string>("");

  // Sauvegarder les todos dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const addTodo = () => {
    const newTodo: Todo ={
      id: Math.random(), 
      title: inputText,
      completed: false
    }
    setTodos([...todos, newTodo])
    setInputText("")
  }

  const removeTodo = (id:number) => {
    setTodos(todos.filter((item) => item.id !== id ))
  }

  const ToggleTogle = (id:number) => {
    setTodos(
      todos.map((item) => item.id === id ? {...item, completed: ! item.completed  }: item )
    )
  }

   const editTodo = (id: number, newTitle: string) => {
     
    setTodos(
      todos.map((item) => (item.id === id ? { ...item, title: newTitle } : item))
    );
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        <div className="max-w-lg mx-auto bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-center mb-6">Todo List</h1>
            <div>
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded mb-4"
                    placeholder="Add a new todo"
                />
                <button
                    onClick={addTodo}
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Ajouter
                </button>
            </div>

            <div>
              {todos.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-2 border-b">
                  <span className={item.completed ? "line-through" : ""}>{item.title}</span>
                  <div>
                    <button onClick={() => ToggleTogle(item.id)}  className="text-white bg-blue-500 px-2 py-1 rounded hover:bg-blue-600 ml-2 mx-2">
                      {item.completed ? "fait" : "à faire"}
                    </button>
                    <button onClick={() => removeTodo(item.id)} className="text-white bg-red-500 px-2 py-1 rounded hover:bg-red-600 ml-2 mx-2">
                      Suprimer
                    </button>
                    <button onClick={() => editTodo(item.id, prompt("Nouvelle tâche:", item.title) || item.title)} className="text-white bg-yellow-500 px-2 py-1 rounded hover:bg-yellow-600 ml-2 mx-2">
                      Modifier
                    </button>
                  </div>
                </div>
              ))}
            </div>
        </div>
    </div>
  );
};

export default App;
