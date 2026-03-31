import React from 'react'
import './CSS/TodoItems.css'
import check from './Assets/check.png'
import rules from './Assets/rules.png'
import notTick from './Assets/notTick.png'

function TodoItems({ setTodos,no, display, text }) {
  
  const toggle = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"))
    for (let i = 0; i < data.length; i++){
      if (data[i].no === no) {
        if (data[i].display === "") {
          data[i].display="line-through"
        }
        else {
          data[i].display = "";
        }
        break;
      }
    }
    setTodos(data)
  }
  
  
  return (
    <>
      <div className="todoitems">
        <div className="todoitems-container" onClick={() => {
          toggle(no)
        }}>
          {display !== "" ? (
            <img src={check} alt="" style={{ width: "20px", height: "20px" }} />
          ) : (
            <img src={rules} alt="" style={{ width: "20px", height: "20px" }} />
          )}

          <div className="todoitems-text">{text}</div>
        </div>
        <img
          src={notTick}
          alt=""
          className="todoitems-cross"
          style={{ width: "20px", height: "20px" }}
        />
      </div>
    </>
  );
}

export default TodoItems
