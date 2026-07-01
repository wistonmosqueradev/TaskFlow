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
import { useTasksStore } from "@/stores/tasksStore";
import { CardHome } from "./components/cardHome";
import { useState } from "react";

export default function Home() {
  const { handleModdal, showModl } = useShowModal();
  const tasks = useTasksStore((state) => state.tasks);
  const [search, setSearch] = useState("");

  const searchData = search.toLocaleLowerCase().trim();
  const dataFilter = tasks.filter((item) => {
    
    return item.title.includes(searchData);
  });
  const addModal = () => {
    handleModdal();
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        px: { xs: 3, md: 6 },
        py: { xs: 4, md: 6 },
        background:
          "radial-gradient(circle at top left, rgba(0,215,255,0.16), transparent 20%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.16), transparent 18%), #040813",
      }}
    >
      <Box
        display="flex"
        gap={2}
        width="100%"
        flexDirection={{ xs: "column", md: "row" }}
      >
        <Card
          sx={{
            height: 400,
            width: { xs: "100%", md: "25%" },
            order: { xs: 2, md: 1 },
          }}
        >
          sis
        </Card>

        <Box
          sx={{
            width: { xs: "100%", md: "75%" },
            order: { xs: 1, md: 2 },
          }}
        >
          <Card sx={{ mb: 2 }}>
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
                  sx={{ maxWidth: 800 }}
                />
                <Button onClick={addModal} sx={{ fontSize: 12 }} variant="contained">
                  Agregar tarea
                </Button>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <Box sx={{ p: 2 }}>
              {tasks.length === 0 ? (
                <Typography color="text.secondary">No hay tareas aún.</Typography>
              ) : dataFilter.length === 0 ? (
                <Typography color="text.secondary">{`No se encontraron tareas para "${search}".`}</Typography>
              ) : (
                dataFilter.map((task) => <CardHome key={task.id} item={task} />)
              )}
            </Box>
          </Card>
        </Box>
      </Box>

      <ModalAddTask close={handleModdal} open={showModl} />
    </Box>
  );
}
