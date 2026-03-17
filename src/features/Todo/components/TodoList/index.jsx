import React from "react";
import PropTypes from "prop-types";
import './style.css';
import classnames from "classnames";

TodoList.PropTypes = {
  todoList: PropTypes.array,
};
TodoList.defaultProps = {
  todoList: [],
};

function TodoList({ todoList, onTodoClick }) {
    const handleTodoClick=(todo, idx)=>{
        if(!onTodoClick) return;
        onTodoClick(todo, idx);
    }
  return (
    <ul className="todo-list">
      {todoList.map((todo, idx) => (
        <li
          key={todo.id}
          className={classnames({
            "todo-item": true,
            completed: todo.status === "completed",
          })}
          onClick={()=>handleTodoClick(todo,idx)}
        >
          {todo.title}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
