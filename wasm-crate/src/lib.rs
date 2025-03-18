use js_sys::Array;
use noise::{NoiseFn, Perlin};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub struct TerrainGenerator {
    seed: u32,
    scale: u32,
    octaves: u32,
    amplitude_falloff: f64,
    frequency_increase: f64,
    exponent: f64,
}

#[wasm_bindgen]
impl TerrainGenerator {
    #[wasm_bindgen(constructor)]
    pub fn new(
        seed: u32,
        scale: u32,
        octaves: u32,
        amplitude_falloff: f64,
        frequency_increase: f64,
        exponent: f64,
    ) -> Self {
        TerrainGenerator {
            seed,
            scale,
            octaves,
            amplitude_falloff,
            frequency_increase,
            exponent,
        }
    }

    #[wasm_bindgen]
    pub fn generate_heights(&self) -> Array {
        let heights = Array::new_with_length(self.scale * self.scale);
        heights.fill(&JsValue::from(0), 0, heights.length());
        let noise = Perlin::new(self.seed);
        let amp_sum = amplitude_sum(&self.octaves, &self.amplitude_falloff);

        for j in 0..self.scale {
            for i in 0..self.scale {
                let mut value: f64 = 0.0;
                let mut frequency = 1.0;
                let mut amplitude = 1.0;
                let base_scale = 4.0;
                for _ in 0..self.octaves {
                    let x = i as f64 / (self.scale as f64 / base_scale) * frequency;
                    let y = j as f64 / (self.scale as f64 / base_scale) * frequency;
                    value += ((noise.get([x, y]) + 1.0) / 2.0) * amplitude;

                    frequency *= self.frequency_increase;
                    amplitude *= self.amplitude_falloff;
                }

                heights.set(
                    j * self.scale + i,
                    JsValue::from((value / amp_sum).powf(self.exponent)),
                );
            }
        }
        heights
    }

    #[wasm_bindgen(getter)]
    pub fn get_seed(&self) -> u32 {
        self.seed
    }

    #[wasm_bindgen(setter)]
    pub fn set_seed(&mut self, seed: u32) {
        self.seed = seed;
    }

    #[wasm_bindgen(getter)]
    pub fn get_scale(&self) -> u32 {
        self.scale
    }

    #[wasm_bindgen(setter)]
    pub fn set_scale(&mut self, scale: u32) {
        self.scale = scale;
    }

    #[wasm_bindgen(getter)]
    pub fn get_octaves(&self) -> u32 {
        self.octaves
    }

    #[wasm_bindgen(setter)]
    pub fn set_octaves(&mut self, octaves: u32) {
        self.octaves = octaves;
    }

    #[wasm_bindgen(getter)]
    pub fn get_amplitude_falloff(&self) -> f64 {
        self.amplitude_falloff
    }

    #[wasm_bindgen(setter)]
    pub fn set_amplitude_falloff(&mut self, amplitude_falloff: f64) {
        self.amplitude_falloff = amplitude_falloff;
    }

    #[wasm_bindgen(getter)]
    pub fn get_frequency_increase(&self) -> f64 {
        self.frequency_increase
    }

    #[wasm_bindgen(setter)]
    pub fn set_frequency_increase(&mut self, frequency_increase: f64) {
        self.frequency_increase = frequency_increase;
    }

    #[wasm_bindgen(getter)]
    pub fn get_exponent(&self) -> f64 {
        self.exponent
    }

    #[wasm_bindgen(setter)]
    pub fn set_exponent(&mut self, exponent: f64) {
        self.exponent = exponent;
    }
}

#[wasm_bindgen]
pub fn generate_heights(
    seed: u32,
    scale: u32,
    octaves: u32,
    amplitude_falloff: f64,
    frequency_increase: f64,
    exponent: f64,
) -> Array {
    let heights = Array::new_with_length(scale * scale);
    heights.fill(&JsValue::from(0), 0, heights.length());
    let noise = Perlin::new(seed);
    let amp_sum = amplitude_sum(&octaves, &amplitude_falloff);

    for j in 0..scale {
        for i in 0..scale {
            let mut value: f64 = 0.0;
            let mut frequency = 1.0;
            let mut amplitude = 1.0;
            let base_scale = 4.0;
            for _ in 0..octaves {
                let x = i as f64 / (scale as f64 / base_scale) * frequency;
                let y = j as f64 / (scale as f64 / base_scale) * frequency;
                value += ((noise.get([x, y]) + 1.0) / 2.0) * amplitude;

                frequency *= frequency_increase;
                amplitude *= amplitude_falloff;
            }

            heights.set(
                j * scale + i,
                JsValue::from((value / amp_sum).powf(exponent)),
            );
        }
    }
    heights
}

pub fn amplitude_sum(&octaves: &u32, &amplitude_falloff: &f64) -> f64 {
    let mut sum = 0.0;
    for i in 0..octaves {
        sum += amplitude_falloff.powf(i as f64);
    }
    sum
}
