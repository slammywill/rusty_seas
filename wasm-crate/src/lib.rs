use wasm_bindgen::prelude::*;
use noise::{NoiseFn, Perlin};
use rand::Rng;

#[wasm_bindgen]
pub struct TerrainGenerator {
    perlin: Perlin,
    seed: u32,
}

#[wasm_bindgen]
impl TerrainGenerator {
    #[wasm_bindgen(constructor)]
    pub fn new(seed: Option<u32>) -> TerrainGenerator {
        let seed = seed.unwrap_or_else(|| rand::thread_rng().gen());
        TerrainGenerator {
            perlin: Perlin::new(seed),
            seed,
        }
    }

    #[wasm_bindgen]
    pub fn generate_heightmap(&self, width: u32, height: u32, scale: f64) -> Vec<f64> {
        let mut heightmap = vec![0.0; (width * height) as usize];

        for y in 0..height {
            for x in 0..width {
                let nx = x as f64 / width as f64;
                let ny = y as f64 / height as f64;
                let noise_value = self.perlin.get([nx * scale, ny * scale]);
                heightmap[(y * width + x) as usize] = noise_value;
            }
        }

        heightmap
    }
}
