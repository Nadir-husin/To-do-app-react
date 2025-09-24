import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import './App.css';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToDo from './ToDo';
import { v4 as uuidv4 } from 'uuid';
import { useState ,useContext, useEffect } from 'react';
import { TodoContext } from './contexts/TodoContext';



export default function ToDoContainer(){
const {toDos, setTodos} = useContext(TodoContext)
const [addInput , setAddInput]= useState("");
const [category , setCategory] = useState("all")



// filtered todos

const completedTodos = toDos.filter((e)=>{
    return e.isCompleted
})

const notYetTodos = toDos.filter((e)=>{
    return !e.isCompleted
})

let renderedTodos = toDos 

if(category == "done"){
    renderedTodos = completedTodos
}else if(category == "not yet")
{
    renderedTodos = notYetTodos
}

let toDosDraw = renderedTodos.map((e)=>{
        return <ToDo key={e.id} element={e}/>
    })


   function changeCategory (e){
    setCategory(e.target.value)
   }


function AddMission(){

    if(addInput){
            let newToDo = {
            id : uuidv4(),
            title : addInput,
            isCompleted : false ,
    }
    const updatedTodos = [...toDos , newToDo]
    setTodos(updatedTodos)
    setAddInput("")
    localStorage.setItem("toDos" , JSON.stringify(updatedTodos))
    }

}

     useEffect(()=>{
        const storageTodos = JSON.parse(localStorage.getItem("toDos")) ?? []
        setTodos(storageTodos)
        document.title = "Noctype Todos"

     },[])

    return(
        
        <>
        <div className='to-do-conatiner'>
            <h2>TO-Do App</h2>
            <div className='add-parent'> 
                <input placeholder='Enter Your Mission' value={addInput} onChange={(e)=>{
                    setAddInput(e.target.value)
                }}></input>
                    <IconButton disabled = {addInput.length === 0} sx={{ backdropFilter: " blur(8px)" , boxShadow : addInput.length === 0 ? "none":'0px 0px 5px 1px white;' , marginLeft : '15px' , color : 'white'}}>
                        <AddIcon onClick={AddMission}/>
                    </IconButton>
            </div> 

                <ToggleButtonGroup
                value={category}
                onChange={changeCategory}
                sx={{marginTop: "20px" , color : 'white'}}
                >
                <ToggleButton value="all" aria-label="left aligned"  sx={{color : 'white' , border: '0.5px solid white' , fontSize:'12px'}}>
                    ALL
                </ToggleButton>
                <ToggleButton value="done" aria-label="centered" sx={{color : 'white' , border: '0.5px solid white', fontSize:'12px'}}>
                    Done
                </ToggleButton>
                <ToggleButton value="not yet" aria-label="right aligned" sx={{color : 'white' , border: '0.5px solid white', fontSize:'12px'}}>
                    Not yet
                </ToggleButton>
                </ToggleButtonGroup>

            <div className='list' style={{maxHeight: "50vh" , overflow : "scroll"}}>
             {toDosDraw}
            </div>
                
        </div>
        </>

    );
}