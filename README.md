# rain 🌧️

A smooth terminal animation of falling raindrops using Unicode characters. Calming, mesmerizing, and surprisingly therapeutic.

![Rain Animation Demo](demo.gif)

## Features

- **Multiple raindrops** falling at different speeds
- **Trail effects** for realistic raindrop motion  
- **Dynamic rain intensity** — raindrops spawn and fade organically
- **Unicode rain characters** — ╎ │ ┃ ║ with varying intensities
- **Color variations** — different shades of blue for depth
- **Smooth animation** at ~12 FPS
- **Responsive** — adapts to your terminal size

## Usage

```bash
npm start
# or
node rain.js
```

Press `Ctrl+C` to exit and stop the rain.

## How it works

- Raindrops spawn at the top and fall down at varying speeds
- Each drop has a trail effect that fades as it falls
- Different Unicode characters (╎ │ ┃ ║) represent different rain intensities
- Colors range from light cyan to dark blue for visual depth
- When raindrops hit the bottom, they respawn at the top
- The number of raindrops dynamically adjusts for variety

## Requirements

- Node.js 14+
- A terminal that supports Unicode and ANSI escape codes
- Works best in terminals with dark backgrounds

## Why?

Sometimes you need to watch the rain fall, even when it's sunny outside. Perfect for:
- Meditation and focus
- Background ambiance while coding
- Testing terminal capabilities
- Just because rain is soothing 🌧️

## Inspiration

Inspired by the simple pleasure of watching rain through a window, and the bouncing ball terminal animations that came before it.