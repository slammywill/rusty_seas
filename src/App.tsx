import React from "react";
import init, { TerrainGenerator } from "../public/pkg/my_wasm_project.js";
import "./App.css";
import { Paper, Grid, Box, CssBaseline } from "@mui/material";

const App = () => {
  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
      }}
    >
      <Box className="container"></Box>
      <Paper elevation={3} className="map">
                <canvas id="canvas"></canvas>
            </Paper>
    </Box>
  );
};

export default App;
