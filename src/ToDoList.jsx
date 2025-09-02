import React, {useState} from 'react';

function Todolist(){

    const[tasks,setTasks] = useState(["Eat Breakfast","Bath", "Walk Around"]);
    const[newTask,setNewTask]=useState("");

    function addTask(){
        if(newTask.trim()!==""){
            setTasks(t=>[...t,newTask]);
            setNewTask("");
        }
    }

    function deleteTask(index){
        const updatedtask = tasks.filter((_,i)=> i !== index);
        setTasks(updatedtask);
    }

    function handleInputchange(event){
        setNewTask(event.target.value);
    }

    function moveTaskUp(index){
        if(index>0){
            const updatedTasks=[...tasks];
            [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index){
        if(index<tasks.length-1){
            const updatedTasks=[...tasks];
            [updatedTasks[index],updatedTasks[index+1]]=[updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return(
        <div className="container" id="Aditya">
            <h1> To-do List</h1>
            <div>
                <input type="text" id="yoyo" placeholder='Enter a task'
                onChange={handleInputchange}
                />
                <button className="btn" onClick={addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((tasks,index)=> <li key={index}>
                    <span className="text">{tasks}</span>
                    <button className="delete-btn" onClick={()=>deleteTask(index)}>Delete</button>
                    <button className="up-btn" onClick={ ()=> moveTaskUp(index)}>Up</button>
                    <button className="delete-btn" onClick={ ()=>moveTaskDown(index)}>Down</button>
                </li>)}
            </ol>
        </div>
    );

}

export default Todolist