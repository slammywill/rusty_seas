import React from "react";
import init, {
  generate_heights,
  TerrainGenerator,
} from "../public/wasm/wasm_crate.js";
import { Application, extend } from "@pixi/react";
import { Container, Graphics } from "pixi.js";
import "./App.css";
import { Paper, Box, Button, Slider, Typography } from "@mui/material";

extend({
  Container,
  Graphics,
});

const DEFAULT_SEED = 0;
const DEFAULT_SCALE = 200;
const DEFAULT_OCTAVES = 5;
const DEFAULT_AMP_FALLOFF = 0.5;
const DEFAULT_FREQ_RATE = 2.0;
const DEFAULT_EXPONENT = 2.0;

const App = () => {
  const pixiRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const [mapData, setMapData] = React.useState<Array<number>>(null);
  const [terrainGenerator, setTerrainGenerator] =
    React.useState<TerrainGenerator | null>(null);

  const U32_MAX = 4_294_967_295;

  React.useEffect(() => {
    async function initWasm() {
      await init();
      setTerrainGenerator(
        new TerrainGenerator(
          DEFAULT_SEED,
          DEFAULT_SCALE,
          DEFAULT_OCTAVES,
          DEFAULT_AMP_FALLOFF,
          DEFAULT_FREQ_RATE,
          DEFAULT_EXPONENT,
        ),
      );
    }

    initWasm();
  }, []);

  const generateMap = () => {
    terrainGenerator.seed = Math.floor(Math.random() * U32_MAX);
    setMapData(terrainGenerator.generate_terrain());
  };

  const getColor = (height: number) => {
    if (height < 0.15) {
      return "#0049e8";
    } else if (height < 0.2) {
      return "#e8d500";
    } else if (height < 0.25) {
      return "#75ad44";
    } else if (height < 0.35) {
      return "#3e9e15";
    } else if (height < 0.5) {
      return "#3e8717";
    } else if (height < 0.6) {
      return "#75741c";
    } else if (height < 0.7) {
      return "#524a3b";
    } else if (height < 0.8) {
      return "#8a8a8a";
    } else {
      return "#f5f5f5";
    }
  };

  const draw = React.useCallback(
    (graphics) => {
      if (!mapData) {
        return;
      }
      const scale = terrainGenerator.get_scale;
      const sideLen = pixiRef.current.clientWidth;
      const pixLen = sideLen / scale;
      graphics.clear();
      for (let i = 0; i < scale; i++) {
        for (let j = 0; j < scale; j++) {
          const height = mapData[j * scale + i];
          graphics.setFillStyle({ color: getColor(height) });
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
            defaultValue={DEFAULT_SCALE}
            onChange={(event, scale) => {
              terrainGenerator.scale = scale;
            }}
            min={50}
            max={400}
            step={5}
            marks={[
              { value: 50, label: "50" },
              { value: 200, label: "200" },
              { value: 400, label: "400" },
            ]}
          />
          <Typography id="octaves-slider">Octaves</Typography>
          <Slider
            aria-labelledby="octaves-slider"
            valueLabelDisplay="auto"
            defaultValue={DEFAULT_OCTAVES}
            onChange={(event, octaves) => {
              terrainGenerator.octaves = octaves;
            }}
            min={1}
            max={10}
            marks={[
              { value: 1, label: "1" },
              { value: 5, label: "5" },
              { value: 10, label: "10" },
            ]}
          />
          <Typography id="amp-falloff-slider">Amplitude Falloff</Typography>
          <Slider
            aria-labelledby="amp-falloff-slider"
            valueLabelDisplay="auto"
            defaultValue={DEFAULT_AMP_FALLOFF}
            onChange={(event, amp_falloff) => {
              terrainGenerator.amplitude_falloff = amp_falloff;
            }}
            min={0.25}
            max={0.75}
            step={0.01}
            marks={[
              { value: 0.25, label: "0.25" },
              { value: 0.5, label: "0.5" },
              { value: 0.75, label: "0.75" },
            ]}
          />
          <Typography id="freq-rate-slider">Frequency Growth Rate</Typography>
          <Slider
            aria-labelledby="freq-rate-slider"
            valueLabelDisplay="auto"
            defaultValue={DEFAULT_FREQ_RATE}
            onChange={(event, freq_rate) => {
              terrainGenerator.frequency_rate = freq_rate;
            }}
            min={1.25}
            max={4}
            step={0.01}
            marks={[
              { value: 1.25, label: "0.25" },
              { value: 2.0, label: "2.0" },
              { value: 4.0, label: "4.0" },
            ]}
          />
          <Typography id="flatness-slider">Flatness</Typography>
          <Slider
            aria-labelledby="flatness-slider"
            valueLabelDisplay="auto"
            defaultValue={DEFAULT_EXPONENT}
            onChange={(event, exponent) => {
              terrainGenerator.exponent = exponent;
            }}
            min={0.5}
            max={5.0}
            step={0.01}
            marks={[
              { value: 0.5, label: "0.5" },
              { value: 2.0, label: "2.0" },
              { value: 5.0, label: "5.0" },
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
