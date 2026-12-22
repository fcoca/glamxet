const fs = require('fs');
const file = 'src/pages/checkout.astro';
let content = fs.readFileSync(file, 'utf8');

content = content.replace("import TestComponent from '../components/TestComponent.tsx';", "import CheckoutPage from '../components/CheckoutPage.tsx';");
content = content.replace('<TestComponent client:load />', '<CheckoutPage client:load />');

fs.writeFileSync(file, content);
console.log('Fixed checkout.astro');
