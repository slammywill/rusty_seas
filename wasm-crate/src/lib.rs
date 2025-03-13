use wasm_bindgen::prelude::*;
use js_sys::Array;
use noise::{OpenSimplex, NoiseFn};

#[wasm_bindgen]
pub fn generate_heights(seed: u32, scale: u32) -> Array {
    let heights = Array::new_with_length(scale * scale);
    let noise = OpenSimplex::new(seed);

    for j in 0..scale {
        for i in 0..scale {
            let x = i as f64 / (scale / 4) as f64;
            let y = j as f64 / (scale / 4) as f64;
            let value = noise.get([x, y]);

            heights.set(j * scale + i, JsValue::from(value));
        }
    }
    
    heights
}
