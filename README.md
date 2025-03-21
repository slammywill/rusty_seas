# Rusty Seas


## About
This is a project for COSC473 demonstrating use of Rust + WebAssembly + React + Typescript.
The application can be used to generate random pixelized maps, mimicing real terrain.
This is achieved through the use of layered perlin noise.
The user is able to adjust the properties of how the noise is mixed together to achieve different results.

## Program Options
There are several sliders that control how the noise is layered to generate the terrain. A description of what each one does is listed below.
1. Map Scale - Controls how many pixels are rendered, i.e. the resolution.
2. Octaves - The number of layers of noise added together.
3. Amplitude Falloff - The strength of each layer as compared to the previous layer, i.e. A value of 0.5 would indicate that layer 2 has 0.5 x the effect on the heightmap as layer 1.
4. Frequency Growth Rate - The scale or detail of each layer as compared to the previous layer, i.e. A value of 2 would indicate that layer 2 is "zoomed out" by a factor of 2.
5. Flatness - The expoent applied to the final height at each pixel. 

## Requirements
To build and run this project, you must have Rust and cargo installed, as well as npm.

## Build + Run
1. To build the application, first clone this repository.
```git clone https://eng-git.canterbury.ac.nz/swi126/rusty-seas.git```

2. Navigate to this directory:
```cd rusty-seas/wasm-crate```

3. Compile the wasm package:
```wasm-pack build --target web --out-dir ../public/wasm```

4. Navigate back to the base project directory:
```cd ..```

5. Install npm packages:
```npm install```

6. Run the program:
```npm run dev```

7. Open the application in your browser at http://localhost:5173/




