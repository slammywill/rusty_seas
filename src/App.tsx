import React from "react";
import init, { generate_heights } from "../public/wasm/wasm_crate.js";
import { Application, extend } from "@pixi/react";
import { Container, Graphics } from "pixi.js";
import "./App.css";
import { Paper, Box, Button, Slider, Typography } from "@mui/material";

extend({
  Container,
  Graphics,
});

const App = () => {
  const pixiRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const [scale, setScale] = React.useState(50);
  const [seed, setSeed] = React.useState(0);
  const [mapData, setMapData] = React.useState(null);

  const U32_MAX = 4_294_967_295;

  React.useEffect(() => {
    async function initWasm() {
      await init();
    }

    initWasm();
  }, []);

  const generateMap = () => {
    setMapData(generate_heights(seed, scale));
    setSeed(Math.floor(Math.random() * U32_MAX));
  };

  const draw = React.useCallback(
    (graphics) => {
      console.log(mapData);
      const sideLen = pixiRef.current.clientWidth;
      const pixLen = sideLen / scale;
      graphics.clear();
      for (let i = 0; i < scale; i++) {
        for (let j = 0; j < scale; j++) {
          const val = mapData[j * scale + i];
          const col = Math.floor(val * 256);
          graphics.setFillStyle({
            color: `rgb(${col}, ${col}, ${col})`,
          });
          graphics.rect(i * pixLen, j * pixLen, pixLen, pixLen);
          graphics.fill();
        }
      }
    },
    [mapData],
  );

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
        <Paper elevation={3} className="paper-input">
          <Typography id="scale-slider">Map Scale</Typography>
          <Slider
            aria-labelledby="scale-slider"
            valueLabelDisplay="auto"
            defaultValue={50}
            onChange={(event, val) => {
              setScale(val);
            }}
            min={10}
            max={250}
            step={5}
            marks={[
              { value: 10, label: "10" },
              { value: 100, label: "100" },
              { value: 250, label: "250" },
            ]}
          />
        </Paper>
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
