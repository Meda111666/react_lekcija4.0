import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { useEffect, useState } from "react";

function App() {
  
  
const [todosItems, setTodosItems] = useState([]);

useEffect(() => {
  console.log(todosItems);
  

},[todosItems])

 

  return (

   
    <div className="container mx-auto flex flex-col items-center justify-center ">
      <h1 className="text-[60px] text-green-500 font-extrabold my-[30px]">Lodo App</h1>

    <TodoInput todosItems={todosItems} setTodosItems={setTodosItems} />
    <TodoList todosItems={todosItems} setTodosItems={setTodosItems} />
    <ToastContainer />

    </div>
    
    
      

  
  )
}

export default App
