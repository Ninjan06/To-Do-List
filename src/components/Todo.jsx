import './CSS/Todo.css'
import { useState, useEffect, useRef } from 'react'
import TodoItems from './TodoItems'
let count = 0
const Todo = () => {
    const [todo, setTodo] = useState([])
    const inputRef = useRef(null)
    const add = () => {
        setTodo([...todo, {no:count++, text: inputRef.current.value, display: ""}])
        inputRef.current.value = ""
        localStorage.setItem("todo-count", count)
    }
    useEffect(() => {
        setTodo(JSON.parse(localStorage.getItem("todo")))
        count = localStorage.getItem("todo-count")
    }, [])
    useEffect(() => {
        setTimeout(() => {
            console.log(todo)
            localStorage.setItem("todo", JSON.stringify(todo))
        }, 1000)
    }, [todo])
  return (
    <div className="todo">
        <div className="todo-header">Todo List</div>
        <div className="todo-add">
            <input ref={inputRef} type="text" placeholder="Add a new task" className="todo-input"/>
            <div onClick={add} className="todo-add-btn">Add</div>
        </div>
        <div className="todo-list">
            {todo.map((item, index) => {
                return <TodoItems key={index} setTodo={setTodo} no={item.no} text={item.text} display={item.display} />
            })}
        </div>
    </div>
  )
}

export default Todo