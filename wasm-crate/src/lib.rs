use js_sys::Array;
use noise::{NoiseFn, Perlin};
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn generate_heights(
    seed: u32,
    scale: u32,
    octaves: u32,
    amplitude_falloff: f64,
    frequency_increase: f64,
    exponent: f64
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
