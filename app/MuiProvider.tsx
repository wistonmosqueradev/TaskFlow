"use client";

import React from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#040813",
      paper: "#111827",
    },
    primary: {
      main: "#00d7ff",
      contrastText: "#020617",
    },
    secondary: {
      main: "#7c3aed",
    },
    text: {
      primary: "#f8fafc",
      secondary: "#94a3b8",
    },
    divider: "rgba(148, 163, 184, 0.18)",
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Inter, sans-serif",
   button:{
  textTransform: 'none'
    }
  },
});

export default function MuiProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
