const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

// Test the exact pattern
const testStr = 'alt=\`${item.nom} - ${item.quantitat} unitats\`';
console.log('Test string:', testStr);
console.log('Test regex on testStr:', /alt=\`[^\`]+\`/.test(testStr));

// Try matching with explicit backtick char
const bt = String.fromCharCode(96);
console.log('Backtick char:', bt, 'code:', bt.charCodeAt(0));

const regex2 = new RegExp('alt=' + bt + '[^' + bt + ']+' + bt, 'g');
console.log('Test regex2:', regex2.test(content));
const matches2 = content.match(regex2);
console.log('Matches2:', matches2);
