import React from "react";
// Comment out WASM import until it's ready
// import init, { TerrainGenerator } from "../public/pkg/my_wasm_project.js";
import { Application, extend } from "@pixi/react"; // Import Graphics from @pixi/react
import { Container, Graphics } from "pixi.js";
import "./App.css";
import { Paper, Box, Button } from "@mui/material";

extend({
  Container,
  Graphics,
});

const App = () => {
  const pixiRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const generateMap = () => {};

  // Use draw function for Graphics component
  const draw = React.useCallback((graphics) => {
    graphics.clear();
    graphics.setFillStyle({ color: "red" });
    graphics.rect(0, 0, 100, 100);
    graphics.fill();
  }, []);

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
        <div ref={pixiRef} className="canvas">
          <Application resizeTo={pixiRef} background="white">
            <pixiGraphics draw={draw} />
          </Application>
        </div>
      </Paper>
    </Box>
  );
};

export default App;
