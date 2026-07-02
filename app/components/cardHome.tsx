import { Task, TaskStatus } from "@/stores/tasksStore";
import { Box, Paper, Stack, Typography } from "@mui/material";
import  { FC,  } from "react";
import { mapDataCard } from "./mapCard/mapCard";
import CardHeader from "./cardHome/CardHeader";
import CardActions from "./cardHome/CardActions";

interface CardProps {
  item: Task;
  setDatosEdit:()=>void

}



export const CardHome: FC<CardProps> = ({ item ,setDatosEdit,}) => {

  const viewModel = mapDataCard({ item });

  return (
    <Paper sx={{ p: 2, mb: 2 }} elevation={1}>
      <Stack spacing={1}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          gap={2}
        >
          <CardHeader item={item}  />
          <CardActions item={item} onEdit={setDatosEdit} />
        </Box>

        <Typography color="text.secondary">{viewModel.description}</Typography>

        <Typography variant="body2">
          Fecha: {viewModel.dueDate || "Sin fecha"}
        </Typography>
      </Stack>
    </Paper>
  );
};
