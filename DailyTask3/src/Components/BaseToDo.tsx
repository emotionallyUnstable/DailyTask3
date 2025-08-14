import { useState, useEffect } from "react"
import { setItem, getItem } from "../utility/localstorage"

function BaseToDo() {
const [inputValue, setInputValue] = useState("")
const [tasks, setTasks] = useState<string[]>(() => {
    const saved = getItem("tasks");
    return Array.isArray(saved) ? saved : [];
})

useEffect(() => {
    setItem("tasks",tasks);
},[tasks])



 const handleClick = () => {
   if (inputValue.trim() === "") return;
   setTasks((prev) => [...prev, inputValue]);
   setInputValue("");
 }

 const handleDelete = (indexToDelete: number) => {
    setTasks((prev) => prev.filter((_, index) => index !== indexToDelete));
 }

  return (
    <>
    <div className="flex justify-center">
        <div className="flex flex-col">

        <div className="flex gap-2 mt-[200px]">
        <input value={inputValue} onChange={(e) => setInputValue(e.target.value)}  className="border-1 rounded-[0.4vw] w-[200px]" type="text" placeholder="Write a new task..." />
        <button onClick={handleClick}  className="border-1 p-[2px]">Add</button>
        </div>

        <div className="flex justify-center">
        <ul className="flex border-1 flex-col">
            <h1 className="">Your Task Here!</h1>
            {tasks.map((task, index) => (
            <li className="flex gap-2" key={index}>{task}
            <button onClick={() => handleDelete(index)} className="border-1">Delete</button></li>  
            ))}
            
        </ul>
        </div>

        </div>
    </div>
    </>
  )
}

export default BaseToDo;