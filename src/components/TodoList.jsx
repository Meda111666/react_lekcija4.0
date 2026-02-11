import React from 'react'
import { MdOutlineDeleteForever } from "react-icons/md";

function TodoList({todosItems, setTodosItems}) {

function removeTodo(id) {
    console.log(id);

    let removeTodo = todosItems.filter((todo) => todo.id !== id);
    setTodosItems(removeTodo);
    
    

}

  return (
    <div className='container mx-auto mt-[30px]rounded-md p-[20px] w-fullflex flex-col items-center justify-center gap-[20px]'>
        <h1 className='text-center text-[40px] underline font-semibold italic'>Todo List</h1>
        <ul>
            {todosItems.length > 0 ? todosItems.map((todo) => (
                 <li  className='w-full bg-slate-300 text-[22px]
                text-bold italic  text-center my-[10px] px-5 py-2 flex items-center justify-between

                '  key={todo.id}>{todo.text} <MdOutlineDeleteForever color='red' onClick={() => removeTodo(todo.id)} /></li> 

                
                
               
            )) : <p className='text-center text-[20px] italic'>No todos available</p>}
        </ul>
    </div>
  )
}

export default TodoList