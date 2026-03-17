import React, { useState } from 'react'
import PropTypes from 'prop-types'
import TodoList from '../components/TodoList'

TodoFeature.PropTypes ={

};

function TodoFeature() {
    const initTodoList = [
        {
            id: 1,
            title: 'Một',
            status: 'new',
        },
        {
            id: 2,
            title: 'Hai',
            status: 'completed',
        },
        {
            id: 3,
            title: 'Ba',
            status: 'new',
        }
    ]
    const [todoList, setTodoList] = useState(initTodoList);
    const handleTodoClick = (todo, idx)=>{
        const newTodoList = [...todoList];
        console.log(todo, idx);
        newTodoList[idx]= {
            ...newTodoList[idx],
            status: newTodoList[idx].status==='new'?'completed':'new',
        };
        setTodoList(newTodoList);
    }
  return (
    <div>
        <h3>Todo List</h3>
        {/* truyền data cha qua các mảng todoList */}
        <TodoList todoList={todoList} onTodoClick={handleTodoClick} />
    </div>
  )
}

export default TodoFeature