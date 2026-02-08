import { useState, useEffect } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import { v4 as uuidv4 } from "uuid";

import ToDoList from "./components/TodoList";
import { TodosContext } from "./TodosContext";
import Loading from "./components/Loading";
import "./App.css";

const initialTodos = [
  {
    id: uuidv4(),
    title: "rwerqreq",
    details: "hjglkdgf",
    isCompleted: false,
  },
];

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
});

function App() {
  const [todos, setTodos] = useState(initialTodos);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  if (isLoading) {
    return <Loading />;
  }
  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          background: "#212121",
          display: "flex",
          alignContent: "center",
          justifyContent: "center",
          height: "100vh",
          direction: "rtl",
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos }}>
          <ToDoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
