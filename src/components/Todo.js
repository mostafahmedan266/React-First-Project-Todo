import { useContext, useState } from "react";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/GridLegacy";
import IconButton from "@mui/material/IconButton";

import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import { TodosContext } from "../TodosContext";

export default function Todo({ todo }) {
  const { todos, setTodos } = useContext(TodosContext);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const [editTodo, setEditTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  function handleCheck() {
    const updatedTodos = todos.map((t) =>
      t.id === todo.id ? { ...t, isCompleted: !t.isCompleted } : t,
    );

    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t) => t.id !== todo.id);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setShowDeleteDialog(false);
  }

  function handleEditConfirm() {
    const updatedTodos = todos.map((t) =>
      t.id === todo.id ? { ...t, ...editTodo } : t,
    );

    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setShowEditDialog(false);
  }

  const checkColor = todo.isCompleted ? "red" : "green";

  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        open={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
      >
        <DialogTitle>هل أنت متأكد من رغبتك في حذف المهمة؟</DialogTitle>
        <DialogContent>
          <DialogContentText>
            لا يمكنك التراجع عن الحذف بعد إتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>إغلاق</Button>
          <Button onClick={handleDeleteConfirm} autoFocus>
            نعم، قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onClose={() => setShowEditDialog(false)}>
        <DialogTitle>تعديل مهمة</DialogTitle>

        <TextField
          margin="dense"
          label="عنوان المهمة"
          fullWidth
          variant="standard"
          value={editTodo.title}
          onChange={(e) => setEditTodo({ ...editTodo, title: e.target.value })}
        />

        <TextField
          margin="dense"
          label="التفاصيل"
          fullWidth
          variant="standard"
          value={editTodo.details}
          onChange={(e) =>
            setEditTodo({ ...editTodo, details: e.target.value })
          }
        />

        <DialogActions>
          <Button onClick={() => setShowEditDialog(false)}>إغلاق</Button>
          <Button onClick={handleEditConfirm} autoFocus>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>

      {/* Todo Card */}
      <Card sx={{ minWidth: 275 }}>
        <CardContent
          style={{
            background: "#252F88",
            margin: "3px 5px",
            borderRadius: "5px",
            color: "white",
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={8}>
              <Typography variant="h5" style={{ fontWeight: "bold" }}>
                {todo.title}
              </Typography>
              <Typography variant="h6">{todo.details}</Typography>
            </Grid>

            <Grid
              item
              xs={4}
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <IconButton
                onClick={handleCheck}
                style={{ background: "white", color: checkColor }}
              >
                <CheckIcon />
              </IconButton>

              <IconButton
                onClick={() => setShowEditDialog(true)}
                style={{ background: "white", color: "blue" }}
              >
                <EditIcon />
              </IconButton>

              <IconButton
                onClick={() => setShowDeleteDialog(true)}
                style={{ background: "white", color: "red" }}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
