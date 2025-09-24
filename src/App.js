import './App.css';
import ToDoContainer from './ToDoContainer';
import { TodoContext } from './contexts/TodoContext';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';





let initailToDos = [

] 





function App() {
      const [toDos , setTodos] = useState(initailToDos)
  return (
    <div className="App">
      <TodoContext.Provider value={{toDos , setTodos}}> 
      <ToDoContainer/>
      </TodoContext.Provider>
    </div>
  );
}

export default App;
