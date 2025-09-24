import './App.css'
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useContext } from 'react';
import { TodoContext } from './contexts/TodoContext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';


export default function ToDo({element}){
const [updateTodo, setUpdateTodo] = React.useState(element.title);
const {toDos , setTodos} = useContext(TodoContext)    
function updateIsCompleted(){
    let updatedTodos = toDos.map((e)=>{

        if(e.id === element.id){
            e.isCompleted = !e.isCompleted
        }
        return e ;
    })
    setTodos(updatedTodos)
    localStorage.setItem("toDos" , JSON.stringify(updatedTodos))


}


function handleDelete(){
    let updatedTodos = toDos.filter((e)=>{
        return e.id !== element.id
    })
    setTodos(updatedTodos)
    localStorage.setItem("toDos" , JSON.stringify(updatedTodos))

}



// dialog 

const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    let updatedTodos = toDos.map((e)=>{
        if(e.id === element.id){
           return {...e , title : updateTodo}
        }
        else{
            return e
        }
    })
    setTodos(updatedTodos)
    localStorage.setItem("toDos" , JSON.stringify(updatedTodos))
    handleClose();
  };

// dialog end 

return(

        
        
        <>
            <div className="to-do-list">
                <Grid container spacing={2} sx={{}} alignItems={'center'}>
                    <Grid size={6} sx={{textAlign:'left'}}>
                    <h3>{element.title}</h3>
                    </Grid>
                    <Grid size={6} >
                        <div className='hoverBtns'>
                        <CheckIcon sx={{ cursor: 'pointer',  borderRadius:'50%' , color : element.isCompleted ? "#4dff00ff" : "white"}} className='hoverIcon' onClick={updateIsCompleted}/>  
                        <EditIcon onClick={handleClickOpen} sx={{ cursor: 'pointer', margin: '0 10px', borderRadius:'50%', color:"#0099ffff" }} className='hoverIcon'/>
                            <Dialog open={open} onClose={handleClose} >
                                <DialogTitle>Edit</DialogTitle>
                                <DialogContent>
                                <form onSubmit={handleSubmit} id="subscription-form">
                                    <TextField
                                    autoFocus
                                    required
                                    id="name"
                                    label="Edit Title"
                                    variant="standard"
                                    value={updateTodo}
                                    onChange={(e)=>{
                                        setUpdateTodo(e.target.value)
                                    }}
                                    />
                                </form>
                                </DialogContent>
                                <DialogActions>
                                <Button onClick={handleClose}>Cancel</Button>
                                <Button type="submit" form="subscription-form">
                                    Confirm Edit
                                </Button>
                                </DialogActions>
                            </Dialog>
                        <DeleteIcon sx={{ cursor: 'pointer',  borderRadius:'50%' , color : '#ff4c4ce5'}} className='hoverIcon'  onClick={handleDelete}/>
                        </div>
                    </Grid>

                </Grid>
            </div>

        
        </>

    );
}