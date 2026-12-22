const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

const regex = /alt=\`[^\`]+\`/g;
console.log('Test:', regex.test(content));
const matches = content.match(regex);
console.log('Matches:', matches);
