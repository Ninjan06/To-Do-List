import './CSS/TodoItems.css'
import tick from './assets/tick.png'
import cross from './assets/red_cross.png'
import not_selected from './assets/not_selected.png'
const TodoItems = ({no, text, display, setTodo}) => {
    const deleteTodo = (no) => {
        let data = JSON.parse(localStorage.getItem("todo"))
        data = data.filter((item)=>item.no!==no)
        setTodo(data)
    }
    const toggle = (no) => {
        let data = JSON.parse(localStorage.getItem("todo"))
        for (let i=0; i<data.length; i++) {
            if (data[i].no === no) {
                if (data[i].display==="") {
                    data[i].display = "selected"
                } else {
                    data[i].display = ""
                }
                break;
            }
        }
        setTodo(data)
        localStorage.setItem("todo", JSON.stringify(data))
    }
  return (
    <div className="todoItems">
        <div className={`todoitems-container ${display}`} onClick={()=>{toggle(no)}}>
            {display===""? <img className="todoitems-not-selected" src={not_selected} alt="" /> : <img className="todoitems-tick" src={tick} alt="" />}
            <div className="todoitems-text">{text}</div>
        </div>
        <img className="todoitems-cross" onClick={()=>{deleteTodo(no)}} src={cross} alt="" />
      
    </div>
  )
}

export default TodoItems