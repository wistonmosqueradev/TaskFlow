import React, { FC } from "react";
import { Box, Typography } from "@mui/material";
import { Task } from "@/stores/tasksStore";

interface Props {
  item: Task;
}

export const CardHeader: FC<Props> = ({ item }) => {
  return (
    <Box>
      <Typography variant="h6">{item.title}</Typography>
    </Box>
  );
};

export default CardHeader;
