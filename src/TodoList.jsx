import React from 'react'

export const TodoList = ({todos,deleteHandler}) => {
  return (
    <div>
        <h1>
            todolist
        </h1>
        {todos.map((task,index)=>
                <div key={index}>
                    <h3>{task} &nbsp; &nbsp; <button onClick={()=>deleteHandler(index)}>Delete</button></h3>
                </div>
        )}
    </div>
  )
}
export default TodoList