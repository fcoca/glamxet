const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

const regex1 = /alt=\`\$\{item\.nom\} - \$\{item\.quantitat\} unitats\`/g;
console.log('Test regex1:', regex1.test(content));

const match1 = content.match(/alt=\`[^`]+\`/g);
console.log('All alt= matches:', match1);

const match2 = content.match(/ariaLabel=\`[^`]+\`/g);
console.log('All ariaLabel= matches:', match2);
