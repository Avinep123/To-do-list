import React, { useState } from 'react'
import Navbar from './components/Navbar'



const App = () => {
  const [Todo, setTodo] = useState("")
  const [Todos, setTodos] = useState([])
    
  const handleAdd=()=>{
    setTodos([...Todos,{id: Date.now(),Todo, isCompleted:false}])
    setTodo("")

  }
   const handleChange=(e)=>{
    setTodo(e.target.value)

  }

  const handleCheckbox = (id) => {
  setTodos(
    Todos.map(item =>
      item.id === id
        ? { ...item, isCompleted: !item.isCompleted }
        : item
    )
  )
}
  const handleDelete = (id) => {
  let newTodos = Todos.filter(item => {
    return item.id !== id
  })
  setTodos(newTodos)
}



 
  return (
    <>
      <Navbar/>
      <div className="container mx-auto  my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">
        <div className="addtodo">
          <h2 className='text-lg font-bold my-5'>Add a Todo</h2>
          <input onChange={handleChange}  value={Todo} className='bg-white w-2/3'   type="text"  />
          <button onClick={handleAdd} className='bg-violet-600 hover:bg-violet-800 p-3 py-1 text-sm font-bold rounded-md mx-6 text-white cursor-pointer'>Add</button>

        </div>
        
          <h2 className='text-lg font-bold'>Your Todos</h2>
          <div className="todos flex flex-col gap-5">
            {Todos.map(item=>{

              

            
              return  <div key={item.id} className="border p-2 rounded-2xl todo flex gap-2 w-7/8 justify-between">
                <input
  type="checkbox"
  checked={item.isCompleted}
  onChange={() => handleCheckbox(item.id)}
/>
                  <div className={item.isCompleted?"line-through":""}>{item.Todo}</div>
                  <div className="buttons flex flex-col gap-2">
                    <button className='bg-violet-600 hover:bg-violet-800 p-3 py-1 text-sm font-bold rounded-md mx-6 text-white cursor-pointer'>Edit</button>
                    <button onClick={() => handleDelete(item.id)}  className='bg-violet-600 hover:bg-violet-800 p-3 py-1 text-sm font-bold rounded-md mx-6 text-white cursor-pointer'>Delete</button>
                  </div></div>

             
          })}
          </div>
        
      </div>
    </>
  )
}

export default App