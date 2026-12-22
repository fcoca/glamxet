const fs = require('fs');

// Check CartSidebar.tsx
let cartSidebar = fs.readFileSync('src/components/CartSidebar.tsx', 'utf8');
console.log('CartSidebar.tsx:');
console.log('  alt fixed:', cartSidebar.includes("alt={item.nom + ' - ' + item.quantitat + ' unitats'}"));
console.log('  ariaLabel Disminuir fixed:', cartSidebar.includes("ariaLabel={'Disminuir quantitat de ' + item.nom}"));
console.log('  ariaLabel Augmentar fixed:', cartSidebar.includes("ariaLabel={'Augmentar quantitat de ' + item.nom}"));
console.log('  ariaLabel Eliminar fixed:', cartSidebar.includes("ariaLabel={'Eliminar ' + item.nom + ' del carret'}"));

// Check carret.astro
let carret = fs.readFileSync('src/pages/carret.astro', 'utf8');
console.log('\ncarret.astro:');
console.log('  imports CartPage:', carret.includes("import CartPage from"));
console.log('  uses CartPage:', carret.includes('<CartPage client:only="react" />'));

// Check checkout.astro
let checkout = fs.readFileSync('src/pages/checkout.astro', 'utf8');
console.log('\ncheckout.astro:');
console.log('  imports CheckoutPage:', checkout.includes("import CheckoutPage from"));
console.log('  uses CheckoutPage:', checkout.includes('<CheckoutPage client:only="react" />'));

// Check Providers.tsx
let providers = fs.readFileSync('src/components/Providers.tsx', 'utf8');
console.log('\nProviders.tsx:');
console.log('  imports CartSidebar:', providers.includes("import CartSidebar from"));
console.log('  uses CartSidebar:', providers.includes('<CartSidebar />'));

// Check CheckoutPage.tsx
let checkoutPage = fs.readFileSync('src/components/CheckoutPage.tsx', 'utf8');
console.log('\nCheckoutPage.tsx:');
console.log('  className fixed (stripe):', checkoutPage.includes("className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'stripe'"));
console.log('  className fixed (paypal):', checkoutPage.includes("className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'paypal'"));
console.log('  className fixed (bizum):', checkoutPage.includes("className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer opacity-60 ' + (selectedMethod === 'bizum'"));
