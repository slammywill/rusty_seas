use wasm_bindgen::prelude::*;
use js_sys::Array;

#[wasm_bindgen]
pub fn generate_heights(scale: u32) -> Array {
    let heights = Array::new_with_length(scale * scale);
    for i in 0..scale*scale {
        heights.set(i, JsValue::from(i));
    }
    heights
}
