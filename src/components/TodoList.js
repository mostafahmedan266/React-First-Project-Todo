import { useState, useEffect, useContext } from "react";
import { v4 as uuidv4 } from "uuid";

import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/GridLegacy";
import Container from "@mui/material/Container";

import Todo from "./Todo";
import { TodosContext } from "../TodosContext";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);

  const [createItem, setCreateItem] = useState("");
  const [displayTodosType, setDisplayTodosType] = useState("all");

  const completedTodos = todos.filter((t) => t.isCompleted);
  const notCompletedTodos = todos.filter((t) => !t.isCompleted);

  let renderingTodos = todos;

  if (displayTodosType === "completed") {
    renderingTodos = completedTodos;
  } else if (displayTodosType === "non-completed") {
    renderingTodos = notCompletedTodos;
  }

  const todosList = renderingTodos.map((item) => (
    <Todo key={item.id} todo={item} />
  ));

  function handleAddTodo() {
    const newTodo = {
      id: uuidv4(),
      title: createItem,
      details: "",
      isCompleted: false,
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setCreateItem("");
  }

  useEffect(() => {
    const localStorageTodos = JSON.parse(localStorage.getItem("todos")) || [];
    if (localStorageTodos) {
      setTodos(localStorageTodos);
    }
  }, []);

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          bgcolor: "#e4edf5",
          marginTop: "200px",
          marginBottom: "200px",
          maxHeight: "70vh",
          overflow: "scroll",
        }}
      >
        <CardContent>
          <Typography
            variant="h3"
            component="div"
            style={{ fontWeight: "bold" }}
          >
            مهامي
          </Typography>

          <Divider />

          <ButtonGroup style={{ marginTop: "20px", direction: "ltr" }}>
            <Button onClick={() => setDisplayTodosType("non-completed")}>
              غير المنجز
            </Button>
            <Button onClick={() => setDisplayTodosType("completed")}>
              المنجز
            </Button>
            <Button onClick={() => setDisplayTodosType("all")}>الكل</Button>
          </ButtonGroup>
        </CardContent>

        {todosList}

        <Grid container spacing={2}>
          <Grid item xs={8}>
            <input
              placeholder="عنوان المهمة"
              className="input-btn"
              value={createItem}
              onChange={(e) => setCreateItem(e.target.value)}
            />
          </Grid>

          <Grid item xs={4}>
            <button
              className="btnbtn"
              disabled={createItem.length === 0}
              onClick={handleAddTodo}
            >
              اضافة
            </button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
