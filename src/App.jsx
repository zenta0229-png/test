import { useState } from 'react'
import './App.css'

function App() {
  const [todos,setTodos]=useState([]);
  const [text,setText]=useState("");
  const [editIndex,setEditIndex]=useState(null);
  const [editText,setEditText]=useState("");

  const handleAdd=()=>{
    if (text.trim()!==""){
      setTodos([...todos,text])

    }else{
      alert("空文字は入力することができません")
    }
    setText("")
  };

  const handleDelete=(index)=>{
    const newTodos=todos.filter((todo,i)=>{
      return index!==i
    })
    setTodos(newTodos);
  };

  const handleEdit=(index)=>{
    setEditIndex(index);
    setEditText(todos[index]);
  }

  const handleEditSave=()=>{
    const newTodos=todos.map((todo,i)=>{
      return i===editIndex?editText:todo
    })
    setTodos(newTodos)
    setEditIndex(null)
  }

  return (
    <>
      <div>
        <h1>Todo List復習回!</h1>
      </div>
      <div>
        <input placeholder='todoを入力' onChange={(e)=>setText(e.target.value)} value={text}/>
        <button onClick={handleAdd}>追加</button>
        <button>aaa</button>
        
      </div>
      <div>
        <ul>
          {todos.map((todo,index)=>{
            return(
              <li key={index}>
                {editIndex===index?(
                  <>
                      <input onChange={(e)=>setEditText(e.target.value)} value={editText}/>
                      <button onClick={handleEditSave}>保存</button>
                  </>

                ):(
                  <>
                  {todo}
                  <button value={editText} onClick={()=>handleEdit(index)}>編集</button>
                  <button onClick={()=>handleDelete(index)}>削除</button>
                  </>
                  
                )}
              </li>

            )
          })}
          
        </ul>
      </div>
    </>
  )
}

export default App
