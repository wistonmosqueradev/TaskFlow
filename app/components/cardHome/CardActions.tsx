import React, { FC } from "react";
import { Box, Button, Chip } from "@mui/material";
import { Task, TaskStatus, useTasksStore } from "@/stores/tasksStore";

interface Props {
  item: Task;
  onEdit?: () => void;
}


const STATUS_CONFIG: Record<TaskStatus, { text: string; color: string }> = {
  "pendiente": { text: "Pendiente", color: "#FF9F43" },
  "en-progreso": { text: "En progreso", color: "#00D7FF" },
  "completada": { text: "Completada", color: "#28C76F" },
};

export const CardActions: FC<Props> = ({ item, onEdit }) => {
  const removeTask = useTasksStore((s) => s.removeTask);
  const config = STATUS_CONFIG[item.status]; 

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Chip 
        label={config.text} 
        sx={{ bgcolor: config.color, color: "#040813", fontWeight: "bold" }} 
        size="small" 
      />
      <Button color="error" size="small" onClick={() => removeTask(item.id)}>
        Eliminar
      </Button>
      <Button size="small" onClick={onEdit}>
        Editar
      </Button>
    </Box>
  );
};

export default CardActions;