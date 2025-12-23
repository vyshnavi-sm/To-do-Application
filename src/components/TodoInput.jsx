import React,{useState,useEffect} from "react";

function TodoInput({addTodo,editTodo}){

    const [text,setText] = useState("")


    useEffect(()=>{
      const edit = async()=>{
            if(editTodo){
            setText(editTodo.text);
        }
        }
        
        edit()
    },[editTodo])

    const handleSubmit =(e)=>{
        e.preventDefault();
        if(text.trim()==="")return

        addTodo(text);
        setText("");
    }
    

    return (
        <form onSubmit={handleSubmit} className="todo-input">
            <input
            type="text"
            placeholder="Enter a text"
            value={text}
            onChange={(e)=>setText(e.target.value)}
            
            />

            <button type="submit">
                {editTodo?"Update":"Add"}
            </button>



        </form>


    )
}

export default TodoInput;