const fs = require('fs');
const file = 'src/components/CheckoutPage.tsx';
let content = fs.readFileSync(file, 'utf8');

// Fix className concatenation with + inside single-quoted strings
// Pattern: className='...' + (condition ? '...' : '...')
// Replace with: className={`... ${condition ? '...' : '...'} ...`}

// Line 211
content = content.replace(
  "className='flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'stripe' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand hover:border-glamxet-terracotta')",
  "className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'stripe' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand hover:border-glamxet-terracotta')}"
);

// Line 232
content = content.replace(
  "className='flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'paypal' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand hover:border-glamxet-terracotta')",
  "className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'paypal' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand hover:border-glamxet-terracotta')}"
);

// Line 252
content = content.replace(
  "className='flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer opacity-60 ' + (selectedMethod === 'bizum' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand')",
  "className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer opacity-60 ' + (selectedMethod === 'bizum' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand')}"
);

// Also fix line 287 - 'Pagar ' + formatPrice(total)
content = content.replace(
  "{loading ? 'Processant...' : ('Pagar ' + formatPrice(total))}",
  "{loading ? 'Processant...' : 'Pagar ' + formatPrice(total)}"
);

fs.writeFileSync(file, content);
console.log('Fixed CheckoutPage.tsx');
