#!/usr/bin/env node

/**
 * rain — a terminal animation of falling raindrops
 * Smooth, calming, and mesmerizing.
 */

const process = require('process');

// Hide cursor
process.stdout.write('\x1b[?25l');

// Cleanup on exit
process.on('exit', () => {
  process.stdout.write('\x1b[?25h');
});
process.on('SIGINT', () => {
  process.stdout.write('\x1b[?25h\n');
  process.exit(0);
});

const width = process.stdout.columns || 80;
const height = process.stdout.rows || 24;

// Rain characters and their intensities
const rainChars = ['╎', '│', '┃', '║'];
const rainColors = ['\x1b[36m', '\x1b[96m', '\x1b[34m', '\x1b[94m']; // Various blues

// Create raindrops
const maxDrops = Math.floor(width / 4);
let raindrops = [];

function createRaindrop() {
  return {
    x: Math.floor(Math.random() * (width - 2)) + 1,
    y: 1,
    speed: Math.random() * 0.5 + 0.5, // Speed between 0.5 and 1
    char: rainChars[Math.floor(Math.random() * rainChars.length)],
    color: rainColors[Math.floor(Math.random() * rainColors.length)],
    trail: Math.floor(Math.random() * 3) + 1 // Trail length 1-3
  };
}

// Initialize raindrops
for (let i = 0; i < maxDrops; i++) {
  const drop = createRaindrop();
  drop.y = Math.floor(Math.random() * height); // Start at random heights
  raindrops.push(drop);
}

let frame = 0;

function clear() {
  process.stdout.write('\x1b[2J\x1b[H');
}

function draw() {
  clear();
  
  // Draw border
  const top = '╔' + '═'.repeat(width - 2) + '╗';
  const bottom = '╚' + '═'.repeat(width - 2) + '╝';
  
  process.stdout.write('\x1b[1;1H' + top);
  for (let i = 2; i < height; i++) {
    process.stdout.write(`\x1b[${i};1H║` + ' '.repeat(width - 2) + '║');
  }
  process.stdout.write(`\x1b[${height};1H` + bottom);
  
  // Draw raindrops with trails
  raindrops.forEach(drop => {
    // Draw trail
    for (let t = 0; t < drop.trail; t++) {
      const trailY = drop.y - t;
      if (trailY >= 2 && trailY < height - 1) {
        // Fade the trail
        const alpha = Math.max(0.3, 1 - (t / drop.trail));
        const trailColor = alpha > 0.7 ? drop.color : '\x1b[90m'; // Dim for trail
        const trailChar = t === 0 ? drop.char : (t === 1 ? '·' : '˙');
        process.stdout.write(`\x1b[${trailY};${drop.x}H${trailColor}${trailChar}\x1b[0m`);
      }
    }
  });
  
  // Draw stats
  const stats = ` Raindrops: ${raindrops.length} | Frame: ${frame} | FPS: ~12 `;
  if (stats.length < width - 4) {
    process.stdout.write(`\x1b[${height - 1};3H\x1b[90m${stats}\x1b[0m`);
  }
}

function update() {
  raindrops.forEach((drop, index) => {
    drop.y += drop.speed;
    
    // Reset raindrop when it hits the bottom
    if (drop.y >= height - 1) {
      raindrops[index] = createRaindrop();
    }
  });
  
  // Occasionally add or remove raindrops for variety
  if (frame % 100 === 0) {
    if (raindrops.length < maxDrops && Math.random() < 0.3) {
      raindrops.push(createRaindrop());
    } else if (raindrops.length > maxDrops / 2 && Math.random() < 0.2) {
      raindrops.splice(Math.floor(Math.random() * raindrops.length), 1);
    }
  }
  
  frame++;
}

// Main loop (roughly 12 FPS for smooth animation)
setInterval(() => {
  draw();
  update();
}, 83);

// Initial draw
draw();