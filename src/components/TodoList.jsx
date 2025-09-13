import { useState } from "react"
import { v4 } from 'uuid';

export const TodoList = () => {
    const [input, setInput] = useState('')
    const [todoList, setTodoList] = useState([]);
    // const [isEdit, setIsEdit] = useState(false);
    // const [editTodo, setEditTodo] = useState({});
    const [editId, setEditId] = useState(null)

    function handleAddToDo(){
        if(input.trim() === '') return;
        let newItem = { id: v4(), title: input, completed: false };
        if (editId) {
            const editedList = todoList.map(t => {
                if (t.id === editId) {
                    return { ...t, title: input }
                } else {
                    return { ...t }
                }
            });
            setTodoList(editedList);
            setEditId(null);
            setInput('')
            return;
        }
        setTodoList(prev => [...prev, newItem]);
        setInput('');
    }

    function handleCheck(id){
        const index = todoList.findIndex(todo => todo.id === id);
        const newTodoList = [...todoList];
        if(index != -1){
            newTodoList[index] = {
                ...newTodoList[index],
                completed: !newTodoList[index].completed
            }
        }
        setTodoList(newTodoList);
        // Using map function
        /*setTodoList(todoList.map(t => {
             if(t.id === id ){
                 return {
                     ...t, 
                     completed : !t.completed,
                 }
             } else {
                 return t;
             }
         }))*/
    }

    function deleteToDo(id){
        const findDelInd = todoList.findIndex(todo =>  todo.id === id);
        const todosDel = [...todoList];
        if (findDelInd !== -1){
            todosDel.splice(findDelInd, 1)
            setTodoList(todosDel)
        }
        // using filter function
        /* setTodoList(todoList.filter(todo => {
             return todo.id !== id
        }))*/
    }

    function editToDo(id){
        let editTodoEl = todoList.find(t => t.id === id);
        setInput(editTodoEl.title)
        setEditId(editTodoEl.id)
    }

    return (
        <div className="app">
            <h1>Todo List</h1>
            <div className="todo-container-input">
                <input placeholder="Enter a Todo" value={input} onChange={(e) => setInput(e.target.value)} type="text"/>
                <button onClick={() => handleAddToDo()}>{editId ? 'Edit' : 'Add'}</button>
            </div>
            <ul className="list-item">
                {
                    todoList.map((todo) => {
                        return (<li key={todo.id}>
                            <input type="checkbox" checked={todo.completed} onChange={() => handleCheck(todo.id)}/>
                            <span className={todo.completed ? "strikeThrough" : ""}>{todo.title}</span>
                            <button onClick={() => deleteToDo(todo.id)}>Delete</button>
                            <button onClick={() => editToDo(todo.id)}>Edit</button>
                        </li>)
                    })
                }
            </ul>
        </div>
    )
}