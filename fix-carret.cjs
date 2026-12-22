const fs = require('fs');
const file = 'src/pages/carret.astro';
let content = fs.readFileSync(file, 'utf8');

content = content.replace("import TestComponent from '../components/TestComponent.tsx';", "import CartPage from '../components/CartPage.tsx';");
content = content.replace('<TestComponent client:load />', '<CartPage client:load />');

fs.writeFileSync(file, content);
console.log('Fixed carret.astro');
