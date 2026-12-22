const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

// Find all backticks in the content
const backtickPositions = [];
for (let i = 0; i < content.length; i++) {
  if (content[i] === '\`') {
    backtickPositions.push(i);
  }
}
console.log('Backtick positions:', backtickPositions);
console.log('Total backticks:', backtickPositions.length);

// Check context around each backtick
backtickPositions.forEach(pos => {
  console.log('Pos', pos, ':', JSON.stringify(content.substring(pos-5, pos+30)));
});
