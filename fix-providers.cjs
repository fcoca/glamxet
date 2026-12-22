const fs = require('fs');
const file = 'src/components/Providers.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace("// import CartSidebar from './CartSidebar';", "import CartSidebar from './CartSidebar';");
content = content.replace("{/* <CartSidebar /> */}", "<CartSidebar />");

fs.writeFileSync(file, content);
console.log('Fixed Providers.tsx');
