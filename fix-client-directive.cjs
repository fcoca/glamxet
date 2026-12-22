const fs = require('fs');

// Fix carret.astro - use client:only="react" to avoid SSR issues
let carret = fs.readFileSync('src/pages/carret.astro', 'utf8');
carret = carret.replace('<CartPage client:load />', '<CartPage client:only="react" />');
fs.writeFileSync('src/pages/carret.astro', carret);

// Fix checkout.astro - use client:only="react" to avoid SSR issues
let checkout = fs.readFileSync('src/pages/checkout.astro', 'utf8');
checkout = checkout.replace('<CheckoutPage client:load />', '<CheckoutPage client:only="react" />');
fs.writeFileSync('src/pages/checkout.astro', checkout);

console.log('Fixed client directives');
