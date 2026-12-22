const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

// Extract the exact substring around the first alt=
const idx = content.indexOf('alt=');
const snippet = content.substring(idx, idx + 60);
console.log('Snippet:', JSON.stringify(snippet));
console.log('Length:', snippet.length);

// Check each character
for (let i = 0; i < snippet.length; i++) {
  console.log(i, snippet[i], snippet.charCodeAt(i));
}

// Now test regex on this exact snippet
const bt = String.fromCharCode(96);
const regex = new RegExp('alt=' + bt + '[^' + bt + ']+' + bt);
console.log('Regex test on snippet:', regex.test(snippet));
