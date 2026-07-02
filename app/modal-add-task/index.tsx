import { Task, TaskStatus, useTasksStore } from "@/stores/tasksStore";
import {
  Box,
  Button,
  MenuItem,
  Modal,
  Stack,
  SxProps,
  TextField,
  Typography,
} from "@mui/material";
import React, { FC, FormEvent, useEffect, useState } from "react";

interface modalProps {
  open: boolean;
  close: () => void;
  openEdit?: boolean;
  taskToEdit: Task | null;
}

const ModalAddTask: FC<modalProps> = ({
  close,
  open,
  openEdit,
  taskToEdit,
}) => {
  const addTask = useTasksStore((state) => state.addTask);
  const updateTask = useTasksStore((state) => state.updateTask);

  const [status, setStatus] = useState<TaskStatus>("pendiente");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (open && openEdit && taskToEdit) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDescription(taskToEdit.description);
      setTitle(taskToEdit.title);
      setDueDate(taskToEdit.dueDate);
      setStatus(taskToEdit.status);
    } else {
      setDescription("");
      setTitle("");
      setDueDate("");
    }
  }, [open, openEdit, taskToEdit]);

  const hasData =
    title.trim() !== "" || description.trim() !== "" || dueDate !== "";

  const handleTask = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() && !description.trim() && !dueDate) return;

    const data = { status, dueDate, description, title };

    if (openEdit && taskToEdit) {
      updateTask(taskToEdit.id, data);
    } else {
      addTask(data);
    }

    setDescription("");
    setTitle("");
    setDueDate("");
    setStatus("pendiente");
    close();
  };

  return (
    <Modal open={open} onClose={close}>
      <Box sx={styleContaineModal} component={"form"} onSubmit={handleTask}>
        <Typography variant="h4" fontWeight={700} textAlign={"center"} mb={4}>
          {openEdit ? "Editar Tarea " : "Nueva Tarea"}
        </Typography>

        <Stack spacing={2}>
          <TextField
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            label="Título"
            placeholder="Ingrese un título"
            fullWidth
          />
          <TextField
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            label="Descripción"
            placeholder="Ingrese una descripción"
            fullWidth
            multiline
            rows={4}
          />

          <TextField
            select
            label="Estado"
            value={status}
            onChange={(event) => setStatus(event.target.value as TaskStatus)}
            fullWidth
          >
            <MenuItem value="pendiente">Pendiente</MenuItem>
            <MenuItem value="en-progreso">En progreso</MenuItem>
            <MenuItem value="completada">Completada</MenuItem>
          </TextField>

          <TextField
            label="Fecha"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />

          <Box display="flex" justifyContent="flex-end" gap={1} py={2}>
            <Button onClick={close} variant="outlined">
              Cancelar
            </Button>
            <Button disabled={!hasData} type="submit" variant="contained">
              {openEdit ? "Guardar Cambios" : "Agregar tarea"}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Modal>
  );
};

export default ModalAddTask;

const styleContaineModal: SxProps = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "90%", sm: 480 },
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};
