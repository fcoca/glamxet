const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

const bt = String.fromCharCode(96); // backtick

// Fix alt={...`...`}
content = content.replace(new RegExp('alt=\\{' + bt + '\\$\\{item\\.nom\\} - \\$\\{item\\.quantitat\\} unitats' + bt + '\\}', 'g'), "alt={item.nom + ' - ' + item.quantitat + ' unitats'}");

// Fix ariaLabel={...`...`}
content = content.replace(new RegExp('ariaLabel=\\{' + bt + 'Disminuir quantitat de \\$\\{item\\.nom\\}' + bt + '\\}', 'g'), "ariaLabel={'Disminuir quantitat de ' + item.nom}");
content = content.replace(new RegExp('ariaLabel=\\{' + bt + 'Augmentar quantitat de \\$\\{item\\.nom\\}' + bt + '\\}', 'g'), "ariaLabel={'Augmentar quantitat de ' + item.nom}");
content = content.replace(new RegExp('ariaLabel=\\{' + bt + 'Eliminar \\$\\{item\\.nom\\} del carret' + bt + '\\}', 'g'), "ariaLabel={'Eliminar ' + item.nom + ' del carret'}");

fs.writeFileSync(file, content);
console.log('Fixed CartSidebar.tsx');
