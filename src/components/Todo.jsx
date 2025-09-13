import { useState } from "react"

export const Todo = () => {
    const [todoInput, setTodoInput] = useState('');
    const [todos, setTodos] = useState([]);

    function handleAddToDo(todoInput){
        console.log('added todo', todoInput);
        setTodos([...todos, todoInput])
    }

    function handleDeleteToDo(todo) {
        console.log('deleted todo', todoInput);
    }

    return (
        <div className="todo-app">
            <h1>Todo App</h1>
            <div className="todo-container-input">
                <input value={todoInput} onChange={(e) => setTodoInput(e.target.value)} type="text" />
                <AddToDo onClick={() => handleAddToDo(todoInput)} />
            </div>
            <TaskList todos={todos} handleDeleteToDo={handleDeleteToDo}/>
        </div>
    )
}

const AddToDo = ({onClick}) => {
    return (
        <button onClick={onClick}>Add</button>
    )
}

const TaskList = ({ todos, handleDeleteToDo }) => {
    return (
        <ul>   
            {todos.map((todo, i) => {
                return (<ListItem todo={todo} i={i} handleDeleteToDo={handleDeleteToDo}/>)
            })}
        </ul>
    )
}

const ListItem = ({ todo, i, handleDeleteToDo }) => {
    return (<div style={{display: "flex", gap: '5px', marginBottom: '10px'}} className="list-item" key={i}>
            <li>{todo}</li>
        <button onClick={() => {
            handleDeleteToDo(todo)
            }}>Delete</button>
        </div>)
}


