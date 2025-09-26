import './App.css'
import React, { useContext, useState } from 'react'
import { TodoContext } from './context/ContextProvider';
import Profile from './components/Profile';

const App = () => {
  const [todo, setTodo] = useState("");
  const { data, setData } = useContext(TodoContext);

  const handleSubmitTodo = (e) => {
    const trim = todo.trim();
    setData((prev) => [...prev, trim]);
    setTodo("");
  }

  return (
    <div>
      <p>{todo}</p>
      <input type="text" value={todo} onChange={(e) => setTodo(e.target.value)} />
      <button onClick={handleSubmitTodo}>Submit</button>
      <Profile />
    </div>
  )
}

export default App
