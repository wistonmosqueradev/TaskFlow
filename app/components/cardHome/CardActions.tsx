import React, { FC } from "react";
import { Box, Button, Chip } from "@mui/material";
import { Task, useTasksStore } from "@/stores/tasksStore";

interface Props {
  item: Task;
  onEdit?: () => void;
  onUpdate?: () => void;
}

export const CardActions: FC<Props> = ({ item, onEdit, onUpdate }) => {
  const removeTask = useTasksStore((s) => s.removeTask);

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Chip label={item.status} color="primary" size="small" />
      <Button color="error" size="small" onClick={() => removeTask(item.id)}>
        Eliminar
      </Button>
      <Button size="small" onClick={onEdit}>
        Editar
      </Button>
      <Button size="small" variant="contained" onClick={onUpdate}>
        Actualizar
      </Button>
    </Box>
  );
};

export default CardActions;
