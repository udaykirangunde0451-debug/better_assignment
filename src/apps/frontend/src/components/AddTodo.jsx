import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useTodos } from '../context/todoList';

const AddTodo = () => {

    const [todo,setTodo] = useState("");
    const {addTodos} = useTodos();

    const addTodoHandler = (e) => {
        e.preventDefault();

        if( todo.length === 0 ) {
            toast.error("please enter a valid todo");
            return;
        }

        toast.success("Todo added successfully");
        addTodos(todo);
        setTodo("");
    }

  return (
    
    <form className=' space-x-3 mt-12 mx-20 flex justify-between gap-10' 
    onSubmit={addTodoHandler}>

        <input type="text"
        className=' rounded border border-gray-700 focus:border-[#c18a00] focus:ring-2 focus:ring-[#c18a00]  outline-nonepy-1 px-3 py-2 leading-8 transition-colors duration-200 ease-in-out w-full bg-[#c18a00] text-black placeholder:text-black text-lg font-medium'
        placeholder='Enter a Todo...'
        value={todo}
        onChange={(e)=> {
            setTodo(e.target.value);
        }} />

        <button type='submit'
        className=' bg-[#c18a00] border-0 py-2 w-[20%] rounded-md hover:bg-[#664900]  active:bg-indigo-700 active:scale-95 text-black hover:text-white font-medium'>
            Add Todo
        </button>

    </form>
  )
}

export default AddTodo
