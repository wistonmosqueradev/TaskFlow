"use client";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import ModalAddTask from "./modal-add-task";
import { useShowModal } from "@/hook/useShowModal";
import { Task, useTasksStore } from "@/stores/tasksStore";
import { CardHome } from "./components/cardHome";
import { useState } from "react";

export default function Home() {
  const { handleModdal, showModl } = useShowModal();
  const tasks = useTasksStore((state) => state.tasks);
  const [search, setSearch] = useState("");
  const [openEdit, setOpenEdit] = useState(false);
  const [Task, setTask] = useState<Task | null>(null);

  const searchData = search.toLocaleLowerCase().trim();
  const dataFilter = tasks.filter((item) => {
    return item.title.toLocaleLowerCase().includes(searchData);
  });

  const handelEdit = (Task: Task) => {
    setOpenEdit(true);
    setTask(Task);
    handleModdal();
  };

  const addModal = () => {
    setOpenEdit(false);
    handleModdal();
    setTask(null);
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",           // Activa Flexbox
        justifyContent: "center",  // Centra horizontalmente
        alignItems: "center",      // Centra verticalmente
        px: { xs: 3, md: 6 },
        py: { xs: 4, md: 6 },
        boxSizing: "border-box",
        background:
          "radial-gradient(circle at top left, rgba(0,215,255,0.16), transparent 20%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.16), transparent 18%), #040813",
      }}
    >
      {/* Contenedor del buscador y la lista de tareas */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 850, // Limita el ancho máximo para que se vea elegante centrado
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        
          <Typography fontWeight={700} textAlign={'center'} variant="h4">Crea tu tarea</Typography>
   
        {/* Card del Buscador y botón */}
        <Card>
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              gap={{ xs: 2 }}
            >
              <TextField
                onChange={(e) => setSearch(e.target.value)}
                placeholder="buscar tarea"
                fullWidth
              />
              <Button
                onClick={addModal}
                sx={{ fontSize: 12, minWidth: "120px" }}
                variant="contained"
              >
                Agregar tarea
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <Box sx={{ p: 2, maxHeight: "60vh", overflowY: "auto" }}> 

            {tasks.length === 0 ? (
              <Typography color="text.secondary">
                No hay tareas aún.
              </Typography>
            ) : dataFilter.length === 0 ? (
              <Typography color="text.secondary">{`No se encontraron tareas para "${search}".`}</Typography>
            ) : (
              dataFilter.map((task) => (
                <CardHome
                  key={task.id}
                  item={task}
                  setDatosEdit={() => handelEdit(task)}
                />
              ))
            )}
          </Box>
        </Card>
      </Box>

      <ModalAddTask
        close={handleModdal}
        open={showModl}
        openEdit={openEdit}
        taskToEdit={Task}
      />
    </Box>
  );
}