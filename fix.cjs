const fs = require('fs');
const file = 'src/components/CartSidebar.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/alt=\`\$\{item\.nom\} - \$\{item\.quantitat\} unitats\`/g, "alt={item.nom + ' - ' + item.quantitat + ' unitats'}");
content = content.replace(/ariaLabel=\`Disminuir quantitat de \$\{item\.nom\}\`/g, "ariaLabel={'Disminuir quantitat de ' + item.nom}");
content = content.replace(/ariaLabel=\`Augmentar quantitat de \$\{item\.nom\}\`/g, "ariaLabel={'Augmentar quantitat de ' + item.nom}");
content = content.replace(/ariaLabel=\`Eliminar \$\{item\.nom\} del carret\`/g, "ariaLabel={'Eliminar ' + item.nom + ' del carret'}");

fs.writeFileSync(file, content);
console.log('Fixed CartSidebar.tsx');
