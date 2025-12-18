import { useState } from 'react'

import './App.css'
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterTabs from './components/filterTabs';


function App(){

  const [todos,setTodos] = useState([])
  const [editTodo,setEditTodo] = useState(null)
    const [filter, setFilter] = useState("all");


  const addTodo = (text) =>{
    if(editTodo){
      setTodos(
        todos.map((todo)=>
          todo.id===editTodo.id?{...todo,text}:todo
        )
      );
      setEditTodo(null)
    }else{
      setTodos([
        ...todos,
        {id:Date.now(),
          text,
          completed:false,
        },
      ]);
    }
  };
  
  const deleteTodo = (id) =>{
    setTodos(todos.filter((todo)=>todo.id!==id));
  }

  const toggleTodo =(id)=>{
    setTodos(todos.map((todo)=>todo.id===id?{...todo,completed:!todo.completed}:todo
  ));
  }

   const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

   return(
    <div className='app'>

      <h1>To-Do Application</h1>

  <TodoInput
    addTodo={addTodo}
    editTodo={editTodo}
  />
  <FilterTabs filter={filter} setFilter={setFilter} />

  <TodoList
   todos={filteredTodos}  
   deleteTodo={deleteTodo}
   toggleTodo={toggleTodo}
   setEditTodo={setEditTodo}
  />      

 </div>
  )
}


export default App
