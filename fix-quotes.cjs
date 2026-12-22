const fs = require('fs');

// Fix carret.astro
let carret = fs.readFileSync('src/pages/carret.astro', 'utf8');
carret = carret.replace(/\\"/g, '"');
fs.writeFileSync('src/pages/carret.astro', carret);

// Fix checkout.astro
let checkout = fs.readFileSync('src/pages/checkout.astro', 'utf8');
checkout = checkout.replace(/\\"/g, '"');
fs.writeFileSync('src/pages/checkout.astro', checkout);

console.log('Fixed quotes in astro files');
