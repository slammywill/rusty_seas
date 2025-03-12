import React from "react";
// Comment out WASM import until it's ready
// import init, { TerrainGenerator } from "../public/pkg/my_wasm_project.js";
import { Application, Graphics } from "pixi.js";
import "./App.css";
import { Paper, Box, Button } from "@mui/material";

const App = () => {
  const pixiRef = React.useRef(null);
  const appRef = React.useRef(null);

  const generateMap = () => {
    // Clear previous application if it exists
    if (appRef.current) {
      appRef.current.destroy(true);
    }

    // Make sure the container exists
    if (pixiRef.current) {
      (async () => {
        // Create new PIXI application
        const app = new Application();

        // Initialize with the container's dimensions
        await app.init({
          antialias: true,
          backgroundColor: 0xffffff,
          width: pixiRef.current.clientWidth,
          height: pixiRef.current.clientHeight,
        });

        // Store the app reference for cleanup
        appRef.current = app;

        // Append the canvas to our reference container
        pixiRef.current.appendChild(app.canvas);

        // Create graphics
        const graphics = new Graphics();
      const width = 50 + Math.floor(Math.random() * 150);
        graphics.rect(0, 50, width, 100);
        graphics.fill(0xde3249);

        // Add graphics to the stage
        app.stage.addChild(graphics);
      })();
    }
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
      }}
    >
      <Box className="container">
        <Button
          variant="contained"
          className="generate-map-btn"
          color="success"
          onClick={generateMap}
        >
          Generate Map
        </Button>
      </Box>
      <Paper elevation={3} className="map">
        <div ref={pixiRef} className="canvas"></div>
      </Paper>
    </Box>
  );
};

export default App;
