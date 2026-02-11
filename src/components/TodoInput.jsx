import React, { useState } from 'react'
import{ toast } from 'react-toastify';

function TodoInput({todosItems, setTodosItems}) {

const[currentTodo, setCurrentTodo] =useState("");

function handleTodoChange(event) {
  setCurrentTodo(event.target.value);

}
function handleTodo() {
    
    
  if(currentTodo) {
    setTodosItems([...todosItems,{ text: currentTodo,id: new Date().getTime()}]);
  setCurrentTodo("");
  toast.success("Todo added successfully");
   
    }
    else {
      toast.warn("Please enter a todo");
    }

  

  }

  return (
    <div className='gap-[20px] flex' >
        <input type="text" placeholder='Enter todo'  className='border-2 border-gray-300 rounded-md px-[20px] py-[10px] outline-none' onChange={handleTodoChange}
        value={currentTodo} />
        <button className='bg-blue-700 text-white rounded-md px-[20px] py-[10px] ' onClick={handleTodo}>Add Todo</button>
      
    </div>
  )
}

export default TodoInput